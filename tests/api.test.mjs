// Tests the real API over real HTTP. Needs the programs in bin/ (see docs/ch09.md).
// Each test gets its own folder, so it has its own database and never touches yours.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { connect } from "node:net";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

const SERVER = resolve("bin/server");
const SEED = resolve("bin/seed");

async function startServer(folder, port) {
  const server = spawn(SERVER, [String(port)], { cwd: folder, stdio: "ignore" });
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error(`the server on port ${port} stopped`);
    try {
      await fetch(`${url}/accounts`);
      const exited = new Promise((done) => server.once("exit", done));
      return { url, stop: () => { server.kill(); return exited; } };
    } catch {
      await new Promise((wait) => setTimeout(wait, 50)); // not listening yet
    }
  }
  server.kill();
  throw new Error(`the server on port ${port} did not start`);
}

/** Runs `body` with `ports.length` servers that share one freshly seeded database. */
async function withServers(ports, body) {
  const folder = mkdtempSync(join(tmpdir(), "blood-wallet-"));
  const servers = [];
  try {
    execFileSync(SEED, { cwd: folder });
    for (const port of ports) servers.push(await startServer(folder, port));
    await body(servers.map((s) => s.url), { folder, servers });
  } finally {
    await Promise.all(servers.map((s) => s.stop()));
    rmSync(folder, { recursive: true, force: true });
  }
}

async function call(url, body, key) {
  const headers = { "content-type": "application/json", ...(key && { "idempotency-key": key }) };
  const options = body && { method: "POST", headers, body: JSON.stringify(body) };
  const response = await fetch(url, options);
  return { status: response.status, json: await response.json() };
}

test("create an account, send money, read the balance and the history", async () => {
  await withServers([8191], async ([url]) => {
    const made = await call(`${url}/accounts`, { name: "Omar", paisa: 5000 });
    assert.deepEqual(made, { status: 201, json: { id: 6, name: "Omar", paisa: 5000 } });

    const sent = await call(`${url}/transfers`, { from: 6, to: 1, paisa: 1250 });
    assert.deepEqual(sent, { status: 201, json: { id: 6, name: "Omar", paisa: 3750 } });

    assert.equal((await call(`${url}/accounts/1`)).json.paisa, 101250);
    const history = (await call(`${url}/accounts/6/transfers`)).json;
    assert.equal(history.length, 1);
    assert.equal(history[0].paisa, 1250);
    assert.match(history[0].sent_at, /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/);
  });
});

test("every error has its own status and code, and no money moves", async () => {
  await withServers([8192], async ([url]) => {
    const refusals = [
      [{ from: 1, to: 2, paisa: 100001 }, 409, "InsufficientFunds"],
      [{ from: 1, to: 99, paisa: 100 }, 404, "AccountNotFound"],
      [{ from: 1, to: 1, paisa: 100 }, 422, "SameAccount"],
      [{ from: 1, to: 2, paisa: 0 }, 422, "InvalidAmount"],
      [{ from: 1, to: 2, paisa: 2500001 }, 422, "InvalidAmount"],
    ];
    for (const [body, status, code] of refusals) {
      const reply = await call(`${url}/transfers`, body);
      assert.equal(reply.status, status);
      assert.equal(reply.json.code, code);
    }
    // Not a whole number of paisa, below zero, and far too large: `http` refuses these before our code runs.
    for (const paisa of ["1.5", "-1", "99999999999999999999"]) {
      const response = await fetch(`${url}/transfers`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: `{"from":1,"to":2,"paisa":${paisa}}`,
      });
      assert.equal(response.status, 422);
      assert.match((await response.json()).detail, /in field `paisa`: expected u64/);
    }
    // The largest possible id must not stop the server.
    await fetch(`${url}/accounts/18446744073709551615`);
    const balances = (await call(`${url}/accounts`)).json.map((a) => a.paisa);
    assert.deepEqual(balances, [100000, 50000, 25000, 75000, 10000]);
  });
});

test("balances survive a restart", async () => {
  await withServers([8193], async ([url], { folder, servers }) => {
    await call(`${url}/transfers`, { from: 1, to: 2, paisa: 300 });
    await servers[0].stop();
    servers[0] = await startServer(folder, 8193);
    assert.equal((await call(`${url}/accounts/1`)).json.paisa, 99700);
    assert.equal((await call(`${url}/accounts/1/transfers`)).json.length, 1);
  });
});

test("many transfers at once never spend the same money twice", async () => {
  // One server answers one request at a time, so it cannot race with itself.
  // Two servers on the same database can.
  await withServers([8195, 8196], async (urls) => {
    for (let round = 0; round < 10; round++) {
      const before = (await call(`${urls[0]}/accounts`)).json;
      const richest = before.reduce((a, b) => (b.paisa > a.paisa ? b : a));
      const others = before.filter((a) => a.id !== richest.id);
      // 20 requests, and each one tries to send the whole balance.
      const replies = await Promise.all(
        Array.from({ length: 20 }, (_, i) =>
          call(`${urls[i % 2]}/transfers`, { from: richest.id, to: others[i % others.length].id, paisa: richest.paisa }),
        ),
      );
      assert.equal(replies.filter((r) => r.status === 201).length, 1, "exactly one transfer may succeed");
      assert.equal(replies.filter((r) => r.json.code === "InsufficientFunds").length, 19);
      const after = (await call(`${urls[1]}/accounts`)).json;
      assert.equal(after.reduce((sum, a) => sum + a.paisa, 0), 260000);
    }
  });
});

test("when the answer gets lost, sending again with the same key moves the money once", async () => {
  await withServers([8197], async ([url], { folder, servers }) => {
    const transfer = { from: 1, to: 2, paisa: 300 };
    const history = async () => (await call(`${url}/accounts/1/transfers`)).json;

    // Send the request, then hang up without reading the answer.
    const body = JSON.stringify(transfer);
    const socket = connect(8197, "127.0.0.1");
    socket.on("error", () => {});
    socket.write(
      `POST /transfers HTTP/1.1\r\nHost: localhost\r\nContent-Type: application/json\r\n` +
        `Idempotency-Key: rent\r\nContent-Length: ${body.length}\r\n\r\n${body}`,
    );
    for (let i = 0; i < 100 && (await history()).length === 0; i++) await new Promise((wait) => setTimeout(wait, 20));
    socket.destroy();

    const again = await call(`${url}/transfers`, transfer, "rent");
    assert.deepEqual(again, { status: 201, json: { id: 1, name: "Maya", paisa: 99700 } });
    assert.equal((await history()).length, 1);

    const different = await call(`${url}/transfers`, { ...transfer, paisa: 301 }, "rent");
    assert.equal(different.status, 422);
    assert.equal(different.json.code, "KeyReused");

    // The key is saved in the database, so it still works after a restart.
    await servers[0].stop();
    servers[0] = await startServer(folder, 8197);
    await call(`${url}/transfers`, transfer, "rent");
    assert.equal((await call(`${url}/accounts/1`)).json.paisa, 99700);
  });
});

test("the same key 20 times at once still moves the money once", async () => {
  await withServers([8198, 8199], async (urls) => {
    for (let round = 1; round <= 10; round++) {
      const replies = await Promise.all(
        Array.from({ length: 20 }, (_, i) => call(`${urls[i % 2]}/transfers`, { from: 1, to: 2, paisa: 100 }, `round-${round}`)),
      );
      assert.ok(replies.every((r) => r.status === 201));
      assert.equal((await call(`${urls[0]}/accounts/1`)).json.paisa, 100000 - round * 100);
    }
  });
});

/** Opens /events and collects the transfers it reports. */
async function listen(url) {
  const hangUp = new AbortController();
  const response = await fetch(`${url}/events`, { signal: hangUp.signal });
  assert.match(response.headers.get("content-type"), /^text\/event-stream/);
  const seen = [];
  let greeted = false;
  (async () => {
    let text = "";
    for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
      text += chunk;
      const events = text.split("\n\n");
      text = events.pop();
      for (const event of events) {
        if (event.includes("event: hello")) greeted = true;
        const data = event.split("\n").find((line) => line.startsWith("data:"));
        if (event.includes("event: transfer")) seen.push(JSON.parse(data.slice(5)));
      }
    }
  })().catch(() => {}); // hanging up ends the loop with an error
  for (let i = 0; i < 100 && !greeted; i++) await new Promise((wait) => setTimeout(wait, 20));
  assert.ok(greeted, "the server says hello at once");
  return { seen, hangUp: () => hangUp.abort() };
}

test("every open page hears about a transfer, also one made by another program", async () => {
  await withServers([8200, 8201], async ([url, other]) => {
    await call(`${url}/transfers`, { from: 1, to: 2, paisa: 1 }); // before anyone listens
    await new Promise((wait) => setTimeout(wait, 600));

    const pages = [await listen(url), await listen(url), await listen(other)];
    await call(`${url}/transfers`, { from: 1, to: 2, paisa: 300 });
    await call(`${other}/transfers`, { from: 2, to: 3, paisa: 50 });
    await call(`${url}/transfers`, { from: 1, to: 2, paisa: 99999999 }); // refused, so not reported
    for (let i = 0; i < 100 && pages.some((p) => p.seen.length < 2); i++) await new Promise((wait) => setTimeout(wait, 20));
    await new Promise((wait) => setTimeout(wait, 600)); // nothing may arrive twice

    for (const page of pages) {
      assert.deepEqual(page.seen.map((t) => [t.from_id, t.to_id, t.paisa]), [[1, 2, 300], [2, 3, 50]]);
      page.hangUp();
    }
    // A page that closed must not stop the server.
    assert.equal((await call(`${url}/transfers`, { from: 1, to: 2, paisa: 1 })).status, 201);
  });
});
