import assert from "node:assert/strict";
import { test } from "node:test";
import { afterRecital, hiddenWords, nextStep, progressOf } from "./progress.ts";

const start = progressOf({}, "any");

test("moves through the steps as each one is said right", () => {
  assert.equal(nextStep(start), "read");
  const one = afterRecital(start, "read", 4, []);
  assert.equal(nextStep(one), "gaps");
  const three = afterRecital(one, "memory", 4, []);
  assert.deepEqual([three.done, nextStep(three)], [3, "memory"]);
  assert.equal(afterRecital(three, "read", 4, []).done, 3);
});

test("keeps a missed word until it is said right while hidden", () => {
  const missed = afterRecital(start, "memory", 4, [2]);
  assert.deepEqual(missed, { done: 0, weak: [2] });
  assert.ok(hiddenWords("gaps", 4, missed.weak).has(2));
  assert.deepEqual(afterRecital(missed, "read", 4, []).weak, [2]);
  assert.deepEqual(afterRecital(missed, "gaps", 4, []).weak, []);
});

test("hides none, some or all of the words", () => {
  assert.deepEqual([...hiddenWords("read", 4, [0])], []);
  assert.deepEqual([...hiddenWords("gaps", 4, [0])], [0, 1, 3]);
  assert.equal(hiddenWords("memory", 4, []).size, 4);
});
