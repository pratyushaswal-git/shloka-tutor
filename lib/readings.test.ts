import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { test } from "node:test";
import { compare, splitWords } from "./compare.ts";
import { wordsAt, type Span } from "./playback.ts";
import { everything, findReading, readings } from "./readings.ts";
import { scripts, toScript } from "./script.ts";
import timings from "./timings.json" with { type: "json" };
import { books } from "./verses.ts";

const titles = (id: string) => findReading(id)!.parts.map((p) => p.title);
const aditya = books.find((b) => b.id === "aditya")!.verses;

test("each reading has its prayers in the right order", () => {
  assert.deepEqual(titles("chalisa"), ["Shri Ram Stuti", "Hanuman Chalisa"]);
  assert.deepEqual(titles("sahasranamam"), ["Opening prayer", "Dhyanam", "Vishnu Sahasranamam", "Closing prayers"]);
  assert.deepEqual(titles("aditya"), ["Gayatri mantra", "Aditya Hridayam"]);
  // Only one of its shlokas is published, so there is nothing to read through yet.
  assert.equal(findReading("gita"), undefined);
  for (const { parts } of readings) {
    const ids = parts.flatMap((p) => p.verses.map((v) => v.id));
    assert.equal(new Set(ids).size, ids.length);
  }
});

test("the Aditya Hridayam has all 31 shlokas in order, and only the last has four lines", () => {
  assert.deepEqual(aditya.map((v) => v.id), Array.from({ length: 31 }, (_, i) => `aditya-hridayam-${i + 1}`));
  assert.deepEqual(aditya.filter((v) => v.lines.length !== 2).map((v) => v.lines.length), [4]);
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

test("a left-out word of the Aditya Hridayam is always noticed", () => {
  for (const { id, lines } of aditya) {
    const words = lines.flatMap(splitWords);
    assert.ok(compare(lines, words.join(" ")).lines.flat().every((w) => w.status === "ok"), id);
    words.forEach((word, i) => {
      const before = words.slice(0, i).join(" ");
      const after = words.slice(i + 1).join(" ");
      for (const said of [`${before} ${after}`, before + after])
        assert.ok(compare(lines, said).lines.flat().some((w) => w.status !== "ok"), `${id}: ${word}`);
    });
  }
});

test("while a verse plays, every word lights up, in order", () => {
  const all = timings as unknown as Record<string, Span[]>;
  for (const v of everything) {
    const spans = all[v.id];
    const lit: number[] = [];
    for (let t = 0; t < spans.at(-1)![1]; t += 1 / 60) {
      const now = wordsAt(spans, t);
      if (now) for (let i = now[0]; i <= now[1]; i++) if (lit.at(-1) !== i && !lit.includes(i)) lit.push(i);
    }
    assert.deepEqual(lit, spans.map((_, i) => i), v.id);
  }
  assert.equal(wordsAt([[0.5, 1]], 0.2), null);
  assert.equal(wordsAt([[0.5, 1], [3, 4]], 2), null, "dark in a long pause");
  assert.deepEqual(wordsAt([[0, 1], [1, 2], [1, 2]], 1.5), [1, 2], "joined words light up together");
});
