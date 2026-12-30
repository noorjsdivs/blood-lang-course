// The browser and the API must give the same answer. This asks both, for the amounts where mistakes hide.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { call, withServers } from "./helpers.mjs";

const CODES = { 201: "ok", 409: "too much", 422: "invalid" };

test("rules.wasm in the browser agrees with the API", async () => {
  const { startRules } = await import("../web/lib/rules.ts");
  const rules = await startRules(readFileSync("web/public/rules.wasm"));
  await withServers([8206], async ([url]) => {
    const rich = (await call(`${url}/accounts`, { name: "Rich", paisa: 9000000 })).json.id;
    for (const id of [1, 5, rich]) {
      const start = (await call(`${url}/accounts/${id}`)).json.paisa;
      for (const paisa of [0, 1, start - 1, start, start + 1, rules.most - 1, rules.most, rules.most + 1]) {
        const balance = (await call(`${url}/accounts/${id}`)).json.paisa;
        const { status } = await call(`${url}/transfers`, { from: id, to: 2, paisa });
        assert.equal(rules.check(balance, paisa), CODES[status], `balance ${balance}, amount ${paisa}`);
      }
    }
  });
});
