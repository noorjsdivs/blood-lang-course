// Plays the part of an AI assistant: starts bin/assistant and speaks MCP to it, one line of JSON at a time.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { test } from "node:test";
import { call, listen, withServers } from "./helpers.mjs";

async function startAssistant(folder) {
  const program = spawn(resolve("bin/assistant"), { cwd: folder, stdio: ["pipe", "pipe", "inherit"] });
  const lines = createInterface({ input: program.stdout })[Symbol.asyncIterator]();
  let id = 0;
  const write = (message) => program.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
  const ask = async (method, params) => {
    write({ id: ++id, method, params });
    const reply = JSON.parse((await lines.next()).value);
    assert.equal(reply.id, id);
    return reply.result;
  };
  await ask("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "test", version: "1" } });
  write({ method: "notifications/initialized" });
  return {
    tools: async () => (await ask("tools/list", {})).tools,
    use: async (name, input) => {
      const result = await ask("tools/call", { name, arguments: input });
      return { ok: !result.isError, text: result.content[0].text };
    },
    stop: () => program.stdin.end(),
  };
}

const answer = (url, id, approve) => call(`${url}/requests/${id}`, { approve });
const balance = async (url, id) => (await call(`${url}/accounts/${id}`)).json.paisa;
const until = async (done) => {
  for (let i = 0; i < 150 && !done(); i++) await new Promise((wait) => setTimeout(wait, 20));
};

test("the assistant asks, the page hears it, and only the person's yes moves money", async () => {
  await withServers([8202], async ([url], { folder }) => {
    const assistant = await startAssistant(folder);
    const page = await listen(url);
    try {
      const names = (await assistant.tools()).map((t) => t.name);
      assert.deepEqual(names, ["list_accounts", "list_transfers", "check_request", "ask_to_send"]);
      assert.equal(JSON.parse((await assistant.use("list_accounts", {})).text)[0].name, "Maya");

      const asked = await assistant.use("ask_to_send", { from: 1, to: 2, paisa: 25000, reason: "Lunch on Friday" });
      assert.match(asked.text, /^Request 1 is waiting/);
      await until(() => page.requests.length === 1);
      assert.equal(page.requests[0][0].reason, "Lunch on Friday");
      assert.equal(await balance(url, 1), 100000);

      // The person says yes, twice by accident.
      assert.deepEqual(await answer(url, 1, true), { status: 200, json: [] });
      assert.deepEqual(await answer(url, 1, true), { status: 200, json: [] });
      assert.equal(await balance(url, 1), 75000);
      assert.equal((await assistant.use("check_request", { request: 1 })).text, "Request 1 is approved.");
      await until(() => page.seen.length === 1 && page.requests.length === 2);
      assert.equal(page.seen.length, 1);
      assert.deepEqual(page.requests[1], []);
    } finally {
      page.hangUp();
      assistant.stop();
    }
  });
});

test("no means no, and bad input gets a clear answer", async () => {
  await withServers([8203], async ([url], { folder }) => {
    const assistant = await startAssistant(folder);
    try {
      await assistant.use("ask_to_send", { from: 1, to: 2, paisa: 25000, reason: "Please" });
      assert.equal((await answer(url, 1, false)).status, 200);
      const late = await answer(url, 1, true);
      assert.equal(late.status, 409);
      assert.equal(late.json.code, "AlreadyClosed");
      assert.equal(await balance(url, 1), 100000);
      assert.equal((await answer(url, 99, true)).status, 404);

      // It is closed, but not forgotten.
      assert.deepEqual((await call(`${url}/requests`)).json, []);
      assert.deepEqual((await call(`${url}/requests/all`)).json.map((r) => r.status), ["declined"]);

      const bad = [
        ["ask_to_send", { from: 1, to: 99, paisa: 1, reason: "x" }, "account 99 does not exist"],
        ["ask_to_send", { from: 1, to: 2, paisa: 1.5, reason: "x" }, "the input is not valid"],
        ["check_request", { request: 7 }, "request 7 does not exist"],
      ];
      for (const [name, input, text] of bad) assert.deepEqual(await assistant.use(name, input), { ok: false, text });
    } finally {
      assistant.stop();
    }
  });
});

test("saying yes and no at the same moment has one winner", async () => {
  await withServers([8204, 8205], async (urls, { folder }) => {
    const assistant = await startAssistant(folder);
    try {
      let left = 100000;
      for (let id = 1; id <= 10; id++) {
        await assistant.use("ask_to_send", { from: 1, to: 2, paisa: 100, reason: "race" });
        const [yes, no] = await Promise.all([answer(urls[0], id, true), answer(urls[1], id, false)]);
        assert.deepEqual([yes.status, no.status].sort(), [200, 409]);
        if (yes.status === 200) left -= 100;
        assert.equal(await balance(urls[0], 1), left);
      }
    } finally {
      assistant.stop();
    }
  });
});
