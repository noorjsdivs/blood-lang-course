import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPaisa, parseTaka } from "./money.ts";

test("formatPaisa always shows two decimal places", () => {
  assert.equal(formatPaisa(0), "৳0.00");
  assert.equal(formatPaisa(5), "৳0.05");
  assert.equal(formatPaisa(100000), "৳1,000.00");
});

test("parseTaka reads taka without floating point errors", () => {
  assert.equal(parseTaka("1.15"), 115);
  assert.equal(parseTaka("250.5"), 25050);
  assert.equal(parseTaka(" 1000 "), 100000);
});

test("parseTaka refuses anything that is not an amount", () => {
  for (const text of ["", "abc", "-5", "1.234", "1e3", "1,000", "."]) {
    assert.equal(parseTaka(text), null, text);
  }
});
