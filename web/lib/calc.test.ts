import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Transfer } from "./api.ts";
import { balanceHistory, previewSend, totalsFor } from "./calc.ts";
import { formatPaisa, parseTaka, toInput } from "./money.ts";
import { startRules } from "./rules.ts";

// The real rules, compiled from Blood. The same file that the browser loads.
const rules = await startRules(readFileSync("public/rules.wasm"));

const transfer = (from_id: number, to_id: number, paisa: number): Transfer => ({ id: 0, from_id, to_id, paisa, sent_at: "" });

test("totals add up what was sent and received", () => {
  const history = [transfer(1, 2, 25050), transfer(2, 1, 5), transfer(1, 3, 100)];
  assert.deepEqual(totalsFor(1, history), { sent: 25150, received: 5 });
  assert.deepEqual(totalsFor(3, history), { sent: 0, received: 100 });
  assert.deepEqual(totalsFor(1, []), { sent: 0, received: 0 });
});

test("the balance history starts before the first transfer and ends at today's balance", () => {
  const newestFirst = [transfer(3, 1, 500), transfer(1, 2, 25000)];
  const maya = { id: 1, name: "Maya", paisa: 75500 };
  assert.deepEqual(balanceHistory(maya, newestFirst).map((p) => p.paisa), [100000, 75000, 75500]);
  assert.deepEqual(balanceHistory(maya, newestFirst, 1).map((p) => p.paisa), [75000, 75500]);
  assert.deepEqual(balanceHistory(maya, []), [{ paisa: 75500, sentAt: null }]);
});

test("the preview shows what is left, down to exactly zero", () => {
  assert.deepEqual(previewSend(rules, 100000, 25050), { answer: "ok", left: 74950 });
  assert.deepEqual(previewSend(rules, 100, 100), { answer: "ok", left: 0 });
});

test("the preview shows how much is missing", () => {
  assert.deepEqual(previewSend(rules, 100, 101), { answer: "too much", missing: 1 });
});

test("the preview refuses an amount that is too large, even with enough money", () => {
  assert.deepEqual(previewSend(rules, 9000000, 2500000), { answer: "ok", left: 6500000 });
  assert.deepEqual(previewSend(rules, 9000000, 2500001), { answer: "invalid", most: 2500000 });
});

test("opening balance + received - sent is the balance, for 1000 random transfers", () => {
  const balances = [0, 100000, 50000, 25000];
  const history: Transfer[] = [];
  for (let i = 0; i < 1000; i++) {
    const from = 1 + Math.floor(Math.random() * 3);
    const to = 1 + (from % 3);
    const paisa = 1 + Math.floor(Math.random() * 30000);
    const after = previewSend(rules, balances[from] ?? 0, paisa);
    if (after.answer !== "ok") continue;
    balances[from] = after.left;
    balances[to] = (balances[to] ?? 0) + paisa;
    history.push(transfer(from, to, paisa));
  }
  for (const [id, opening] of [[1, 100000], [2, 50000], [3, 25000]] as const) {
    const { sent, received } = totalsFor(id, history);
    assert.equal(opening + received - sent, balances[id]);
  }
});

test("an amount put into the form reads back as the same paisa", () => {
  for (const paisa of [1, 5, 99, 100, 115, 74950, 2500000]) {
    assert.equal(parseTaka(toInput(paisa)), paisa, formatPaisa(paisa));
  }
});
