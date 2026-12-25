import assert from "node:assert/strict";
import { test } from "node:test";
import { compare } from "./compare.ts";
import { toScript } from "./script.ts";
import { books } from "./verses.ts";

const chalisa = books.find((b) => b.title === "Hanuman Chalisa")!.verses;

test("has 2 opening dohas, 40 chaupais and 1 closing doha", () => {
  assert.equal(chalisa.length, 43);
  assert.equal(chalisa.filter((v) => v.title.startsWith("Chaupai")).length, 40);
  assert.equal(new Set(chalisa.map((v) => v.id)).size, 43);
});

test("every verse can be written in each script and checked", () => {
  for (const { id, lines } of chalisa) {
    for (const script of ["roman", "tamil"] as const)
      assert.doesNotMatch(toScript(lines.join(" "), script, false), /[\u0900-\u097F]/, id);
    const words = compare(lines, lines.join(" ")).lines.flat();
    assert.ok(words.every((w) => w.status === "ok"), id);
    // Leaving out any one word must be noticed.
    words.forEach((_, i) => {
      const said = words.filter((_, j) => j !== i).map((w) => w.word).join(" ");
      assert.ok(compare(lines, said).lines.flat().some((w) => w.status !== "ok"), `${id}, word ${i + 1}`);
    });
  }
});
