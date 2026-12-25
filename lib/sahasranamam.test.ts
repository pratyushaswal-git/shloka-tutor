import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, splitWords } from "./compare.ts";
import { toScript } from "./script.ts";
import { books } from "./verses.ts";

const { verses, source } = books.find((b) => b.title === "Vishnu Sahasranamam")!;

test("has all 108 shlokas in order, two lines each, with credit", () => {
  assert.deepEqual(verses.map((v) => v.id), Array.from({ length: 108 }, (_, i) => `vishnu-sahasranamam-${i + 1}`));
  assert.ok(verses.every((v) => v.lines.length === 2));
  // The source has editor's notes such as "(or विरतो)"; none may reach the app.
  assert.ok(verses.every((v) => v.lines.every((line) => /^[\u0900-\u0963 ]+$/.test(line))));
  assert.match(source!.licence, /CC BY-SA/);
});

test("accepts Sanskrit spellings Saaras uses, but still notices a skipped name", () => {
  const wrong = (n: number, said: string) =>
    compare(verses[n - 1].lines, said).lines.flat().filter((w) => w.status !== "ok").map((w) => w.word);
  // Real Saaras output for shlokas said in full.
  assert.deepEqual(wrong(1, "विश्वं विष्णुर्वषट्कारो भूतभव्यभवत्प्रभु भूतकृत् भूतभृद्भावो भूतात्मा भूतभावनः"), []);
  assert.deepEqual(wrong(43, "रामो विरामो विरजो मार्गो नेयो नयो अनयः वीरः शक्तिमता श्रेष्ठो धर्मो धर्मविदुत्तमः"), []);
  // Real Saaras output with one name left out.
  assert.deepEqual(wrong(1, "विश्वं विष्णुर्व षट्कारो भूतभव्यभवत्प्रभुः। भूतकृत् भूतभृद्भावो भूतभावनः।"), ["भूतात्मा"]);
  assert.deepEqual(wrong(3, "योगो योगविदाम् प्रधान पुरुषेश्वरः नारसिंहपुः श्रीमान् केशवः पुरुषोत्तमः"), ["नेता"]);
});

test("matches what Pratyush recited in their own voice", () => {
  const wrong = (n: number, said: string) =>
    compare(verses[n - 1].lines, said).lines.flat().filter((w) => w.status !== "ok").map((w) => w.word);
  assert.deepEqual(wrong(2, "पूतात्मा परमात्मा च मुक्तानां परमा गतिः अव्ययः पुरुषः साक्षी क्षेत्रज्ञोक्षरः एव च"), []);
  assert.deepEqual(wrong(4, "सर्वः शर्वः शिवः स्थाणुर्भूताधिर्निधिः व्ययः सम्भवो भावनो भर्ता प्रभवः प्रभुरेश्वरः"), []);
  // विधाता was left out.
  assert.deepEqual(wrong(5, "स्वयम्भूः शम्भुरादित्यः पुष्कराक्षो महास्वनः अनादिनेधनो धाता धातुरुत्तमः"), ["विधाता"]);
});

test("every shloka can be written in each script, and every missed word is noticed", () => {
  for (const { id, lines } of verses) {
    for (const script of ["roman", "tamil"] as const)
      assert.doesNotMatch(toScript(lines.join(" "), script, true), /[\u0900-\u097F]/, id);
    const words = splitWords(lines.join(" "));
    assert.ok(compare(lines, words.join(" ")).lines.flat().every((w) => w.status === "ok"), id);
    words.forEach((word, i) => {
      const before = words.slice(0, i).join(" ");
      const after = words.slice(i + 1).join(" ");
      // Saaras may also join the words on either side of the missing one.
      for (const said of [`${before} ${after}`, before + after])
        assert.ok(compare(lines, said).lines.flat().some((w) => w.status !== "ok"), `${id}: ${word}`);
    });
  }
});
