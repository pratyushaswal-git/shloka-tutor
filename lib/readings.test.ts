import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { test } from "node:test";
import { splitWords } from "./compare.ts";
import { everything, findReading, readings } from "./readings.ts";
import { scripts, toScript } from "./script.ts";
import timings from "./timings.json" with { type: "json" };

const titles = (id: string) => findReading(id)!.parts.map((p) => p.title);

test("each reading has its prayers in the right order", () => {
  assert.deepEqual(titles("chalisa"), ["Shri Ram Stuti", "Hanuman Chalisa"]);
  assert.deepEqual(titles("sahasranamam"), ["Opening prayer", "Dhyanam", "Vishnu Sahasranamam", "Closing prayers"]);
  // Only one of its shlokas is published, so there is nothing to read through yet.
  assert.equal(findReading("gita"), undefined);
  for (const { parts } of readings) {
    const ids = parts.flatMap((p) => p.verses.map((v) => v.id));
    assert.equal(new Set(ids).size, ids.length);
  }
});

test("the prayers hold only Devanagari, and can be written in every script", () => {
  for (const v of everything)
    for (const line of [...v.lines, ...(v.speaker ? [v.speaker] : [])]) {
      assert.match(line, /^[\u0900-\u0963 -]+$/, v.id);
      for (const { id } of scripts.slice(1)) {
        const written = toScript(line, id, v.listenIn === "sa-IN");
        assert.doesNotMatch(written, /[\u0900-\u097F]|\p{Cn}/u, `${v.id} in ${id}`);
      }
    }
});

test("every word can be heard: it has a time inside the recording of its verse", () => {
  const all = timings as unknown as Record<string, [number, number][]>;
  for (const v of everything) {
    const file = `public/audio/${v.id}.mp3`;
    assert.ok(existsSync(file), file);
    const spans = all[v.id];
    assert.equal(spans?.length, v.lines.flatMap(splitWords).length, `${v.id}: run npm run timings`);
    // Recordings are at least 32 kbit a second, so this is longer than any of them.
    const longest = statSync(file).size / 4000;
    spans.forEach(([start, end], i) => {
      assert.ok(start >= 0 && end > start + 0.1 && end < longest, `${v.id}, word ${i + 1}`);
      if (i > 0) assert.ok(start >= spans[i - 1][0], `${v.id}, word ${i + 1} is out of order`);
    });
  }
});

test("the word lists of the new texts use words as they stand in the verse, so a tap finds them", () => {
  for (const v of everything.filter((v) => /^(aditya|ram-stuti|gayatri)/.test(v.id))) {
    const text = ` ${v.lines.flatMap(splitWords).join(" ")} `;
    for (const { word } of v.words) assert.ok(text.includes(` ${word} `), `${v.id}: ${word}`);
  }
});
