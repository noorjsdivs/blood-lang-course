import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { colorParts, SNIPPETS } from "./snippets.ts";

test("the code on the page is really in the project", () => {
  for (const { file, code } of SNIPPETS) assert.ok(readFileSync(`../${file}`, "utf8").includes(code), file);
});

test("coloring changes no letter", () => {
  for (const { code } of SNIPPETS) assert.equal(colorParts(code).map((p) => p.text).join(""), code);
});
