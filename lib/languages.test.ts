import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isChecked, languages, type Translations } from "./languages.ts";
import { everything } from "./readings.ts";
import { verses } from "./verses.ts";

const scriptOf: Record<string, string> = {
  bn: "Bengali", gu: "Gujarati", kn: "Kannada", ml: "Malayalam", mr: "Devanagari",
  od: "Oriya", pa: "Gurmukhi", ta: "Tamil", te: "Telugu",
};

test("every translated language covers every meaning and name, in its own letters", () => {
  for (const { id } of languages) {
    if (isChecked(id)) continue;
    const saved: Translations = JSON.parse(readFileSync(`public/meanings/${id}.json`, "utf8"));
    const texts: (string | null)[] = [];
    for (const verse of new Set([...verses, ...everything])) {
      if (verse.meaning) texts.push(saved.verses[verse.id]);
      if (verse.names) {
        // Names are matched by position, so a missing one would shift the rest.
        assert.equal(saved.names[verse.id]?.length, verse.names.length, `${id} ${verse.id}`);
        texts.push(...saved.names[verse.id]);
      }
    }
    const letters = new RegExp(`\\p{L}`, "gu");
    const own = new RegExp(`\\p{Script=${scriptOf[id]}}`, "u");
    for (const text of texts) {
      assert.notEqual(text, undefined, `${id} is missing a meaning. Run npm run translate`);
      if (text) for (const letter of text.match(letters)!) assert.match(letter, own, `${id}: ${text}`);
    }
    // A text that failed the review is null and shown in English. That should stay rare.
    assert.ok(texts.filter((t) => t === null).length <= texts.length / 10, `${id} has too many gaps`);
  }
});
