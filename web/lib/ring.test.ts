import assert from "node:assert/strict";
import { test } from "node:test";
import { COINS, LAP, MOST_TIPPED, poseOf, WAVE } from "../components/coins/ring.ts";

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);

test("the first coin starts at the top, moves clockwise, and is back after one lap", () => {
  near(poseOf(0, 0).position[0], 0);
  assert.ok(poseOf(0, 1).position[0] > 0, "it moves to the right first");
  poseOf(0, LAP).position.forEach((value, i) => near(value, poseOf(0, 0).position[i] ?? NaN));
});

test("each coin tips in turn and lies flat in between, and none turns its back", () => {
  for (let i = 0; i < COINS; i++) {
    near(poseOf(i, (i * WAVE) / COINS).tip, MOST_TIPPED);
    near(poseOf(i, (i * WAVE) / COINS + WAVE / 2).tip, 0);
  }
  for (let time = 0; time < LAP; time += 0.1) assert.ok(poseOf(2, time).tip < Math.PI / 2);
});
