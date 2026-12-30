import assert from "node:assert/strict";
import { test } from "node:test";
import type { Transfer } from "./api.ts";
import { previewSend, totalsFor } from "./calc.ts";
import { formatPaisa, parseTaka, toInput } from "./money.ts";

const transfer = (from_id: number, to_id: number, paisa: number): Transfer => ({ id: 0, from_id, to_id, paisa, sent_at: "" });

test("totals add up what was sent and received", () => {
  const history = [transfer(1, 2, 25050), transfer(2, 1, 5), transfer(1, 3, 100)];
  assert.deepEqual(totalsFor(1, history), { sent: 25150, received: 5 });
  assert.deepEqual(totalsFor(3, history), { sent: 0, received: 100 });
  assert.deepEqual(totalsFor(1, []), { sent: 0, received: 0 });
});

test("the preview shows what is left, down to exactly zero", () => {
  assert.deepEqual(previewSend(100000, 25050), { ok: true, left: 74950 });
  assert.deepEqual(previewSend(100, 100), { ok: true, left: 0 });
});

test("the preview shows how much is missing", () => {
  assert.deepEqual(previewSend(100, 101), { ok: false, missing: 1 });
});

test("opening balance + received - sent is the balance, for 1000 random transfers", () => {
  const balances = [0, 100000, 50000, 25000];
  const history: Transfer[] = [];
  for (let i = 0; i < 1000; i++) {
    const from = 1 + Math.floor(Math.random() * 3);
    const to = 1 + (from % 3);
    const paisa = 1 + Math.floor(Math.random() * 30000);
    const after = previewSend(balances[from] ?? 0, paisa);
    if (!after.ok) continue;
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
