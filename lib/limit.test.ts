import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { createLimiter } from "./limit.ts";
import { verses } from "./verses.ts";

test("limits each key separately and resets after the window", () => {
  const allow = createLimiter(2, 1000);
  assert.deepEqual([allow("a", 0), allow("a", 1), allow("a", 2)], [true, true, false]);
  assert.equal(allow("b", 2), true);
  assert.equal(allow("a", 1000), true);
});

test("every verse has saved audio", () => {
  for (const { id } of verses) assert.ok(existsSync(`public/audio/${id}.mp3`), `run npm run audio for ${id}`);
});
