import assert from "node:assert/strict";
import { test } from "node:test";
import { nextAttempt } from "./attempt.ts";

test("sending again after a lost answer keeps the key", () => {
  const first = nextAttempt(null, 2, 25050);
  assert.equal(nextAttempt(first, 2, 25050).key, first.key);
});

test("a different receiver or amount gets a new key", () => {
  const first = nextAttempt(null, 2, 25050);
  assert.notEqual(nextAttempt(first, 3, 25050).key, first.key);
  assert.notEqual(nextAttempt(first, 2, 25051).key, first.key);
});

test("two separate transfers never share a key", () => {
  assert.notEqual(nextAttempt(null, 2, 25050).key, nextAttempt(null, 2, 25050).key);
});
