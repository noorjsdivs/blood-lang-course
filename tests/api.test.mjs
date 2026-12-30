// Tests the real API over real HTTP. Needs the programs in bin/ (see docs/ch09.md).
// Each test gets its own folder, so it has its own database and never touches yours.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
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

async function call(url, body) {
  const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  const response = await fetch(url, options);
  return { status: response.status, json: await response.json() };
}

test("create an account, send money, read the balance and the history", async () => {
  await withServers([8191], async ([url]) => {
    const made = await call(`${url}/accounts`, { name: "Tania", paisa: 5000 });
    assert.deepEqual(made, { status: 201, json: { id: 4, name: "Tania", paisa: 5000 } });

    const sent = await call(`${url}/transfers`, { from: 4, to: 1, paisa: 1250 });
    assert.deepEqual(sent, { status: 201, json: { id: 4, name: "Tania", paisa: 3750 } });

    assert.equal((await call(`${url}/accounts/1`)).json.paisa, 101250);
    const history = (await call(`${url}/accounts/4/transfers`)).json;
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
    assert.deepEqual(balances, [100000, 50000, 25000]);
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
      assert.equal(after.reduce((sum, a) => sum + a.paisa, 0), 175000);
    }
  });
});
