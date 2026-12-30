// Starts the real programs from bin/ and talks to them over HTTP.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const SERVER = resolve("bin/server");
const SEED = resolve("bin/seed");

export async function startServer(folder, port) {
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
export async function withServers(ports, body) {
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

export async function call(url, body, key) {
  const headers = { "content-type": "application/json", ...(key && { "idempotency-key": key }) };
  const options = body && { method: "POST", headers, body: JSON.stringify(body) };
  const response = await fetch(url, options);
  return { status: response.status, json: await response.json() };
}

/** Opens /events and collects what it reports: transfers, and each new list of open requests. */
export async function listen(url) {
  const hangUp = new AbortController();
  const response = await fetch(`${url}/events`, { signal: hangUp.signal });
  assert.match(response.headers.get("content-type"), /^text\/event-stream/);
  const seen = [];
  const requests = [];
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
        if (event.includes("event: requests")) requests.push(JSON.parse(data.slice(5)));
      }
    }
  })().catch(() => {}); // hanging up ends the loop with an error
  for (let i = 0; i < 100 && !greeted; i++) await new Promise((wait) => setTimeout(wait, 20));
  assert.ok(greeted, "the server says hello at once");
  return { seen, requests, hangUp: () => hangUp.abort() };
}
