import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, splitWords } from "./compare.ts";
import { toScript } from "./script.ts";
import { books } from "./verses.ts";

test("every Gita shloka has clean text and a meaning, and every missed word is noticed", () => {
  const { verses } = books.find((b) => b.title === "Bhagavad Gita")!;
  assert.equal(verses.length, 12);
  for (const { id, lines, meaning, words } of verses) {
    assert.ok(lines.length === 2 && lines.every((line) => /^[\u0900-\u0963 ]+$/.test(line)), id);
    assert.ok(meaning?.hi && meaning.en && words.length > 0, id);
    for (const script of ["roman", "tamil"] as const)
      assert.doesNotMatch(toScript(lines.join(" "), script, true), /[\u0900-\u097F]/, id);
    const all = splitWords(lines.join(" "));
    all.forEach((word, i) => {
      const said = all.filter((_, j) => j !== i).join(" ");
      assert.ok(compare(lines, said).lines.flat().some((w) => w.status !== "ok"), `${id}: ${word}`);
    });
  }
});
