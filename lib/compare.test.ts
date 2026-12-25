import assert from "node:assert/strict";
import { test } from "node:test";
import { compare } from "./compare.ts";
import { verses } from "./verses.ts";

// Transcripts are based on real Saaras v4 output (verbatim mode).
const [chalisa, gita] = verses.map((v) => v.lines);
const problems = (lines: string[], transcript: string) => {
  const result = compare(lines, transcript);
  return {
    words: result.lines.flat().filter((w) => w.status !== "ok").map((w) => `${w.status}:${w.word}`),
    extra: result.extra,
  };
};
const none = { words: [], extra: [] };

test("accepts a correct recitation despite spelling differences", () => {
  assert.deepEqual(problems(chalisa, "जय हनुमान ज्ञान गुण सागर जय कपीस तिहू लोक उजागर"), none);
  assert.deepEqual(problems(gita, "कर्मणेवाधिकारस्ते मा फलेषु कदाचन मा कर्मफलहेतुर्भूर्मा ते संगोऽस्त्वकर्मणि"), none);
});

test("accepts words that are split or joined differently", () => {
  assert.deepEqual(problems(gita, "कर्मण्येवा धिकारस्ते माफलेषु कदाचन मा कर्मफल हेतुर्भूर्मा ते संगोऽस्त्वकर्मणि"), none);
});

test("finds missed words", () => {
  assert.deepEqual(problems(chalisa, "जय हनुमान ज्ञान सागर जय कपीस तिहु उजागर").words, ["missed:गुन", "missed:लोक"]);
  assert.deepEqual(problems(gita, "कर्मण्येवाधिकारस्ते मा फलेषु मा कर्मफलहेतुर्भूर्मा ते संगोऽस्त्वकर्मणि").words, ["missed:कदाचन"]);
});

test("finds wrong words", () => {
  assert.deepEqual(problems(chalisa, "जय हनुमान ज्ञान गुण नागर जय कपीस तिहुँ लोक उजागर").words, ["wrong:सागर"]);
  // Bulbul really said this when the text ended in ॥, so it must not pass.
  assert.deepEqual(problems(chalisa, "जय हनुमान ज्ञान गुण सागर जय कपीस तिहुँ लोक उजागरत").words, ["wrong:उजागर"]);
  assert.deepEqual(problems(gita, "कर्मण्येवाधिकारस्ते मा जनेषु कदाचन मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि").words, ["wrong:फलेषु"]);
});

test("does not accept lines in the wrong order, extra words or silence", () => {
  assert.notDeepEqual(problems(chalisa, "जय कपीस तिहू लोक उजागर जय हनुमान ज्ञान गुण सागर"), none);
  assert.deepEqual(problems(chalisa, "जय जय हनुमान ज्ञान गुण सागर जय कपीस तिहू लोक उजागर").extra, ["जय"]);
  assert.equal(problems(chalisa, "").words.length, 10);
});
