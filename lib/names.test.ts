import assert from "node:assert/strict";
import { test } from "node:test";
import { compare } from "./compare.ts";
import { missedNames, names, partsOf } from "./names.ts";
import { findVerse } from "./verses.ts";

const check = (n: number, said: string) => {
  const id = `vishnu-sahasranamam-${n}`;
  const { lines } = findVerse(id)!;
  return missedNames(lines, names[id], compare(lines, said).lines.flat(), said).map((x) => x.word);
};

test("the first ten shlokas hold 94 names, and together they rebuild the text", () => {
  assert.equal(Object.values(names).flat().length, 94);
  for (const [id, list] of Object.entries(names)) {
    const { lines } = findVerse(id)!;
    const parts = partsOf(lines, list).flat();
    assert.deepEqual([...new Set(parts.map((p) => p.name).filter((n) => n !== null))], list.map((_, i) => i), id);
    assert.deepEqual(parts.filter((p) => p.name === null).map((p) => p.text), id.endsWith("-2") ? ["च", "एव", "च"] : [], id);
    const words = lines.join(" ").split(" ");
    words.forEach((word, i) => assert.equal(parts.filter((p) => p.position === i).map((p) => p.text).join(""), word));
  }
});

test("names the one that was skipped, even inside a joined word", () => {
  // Real Saaras output with one name left out.
  assert.deepEqual(check(1, "विश्वं विष्णुर्व षट्कारो भूतभव्यभवत्प्रभुः। भूतकृत् भूतभृद्भावो भूतभावनः।"), ["भूतात्मा"]);
  assert.deepEqual(check(3, "योगो योगविदाम् प्रधान पुरुषेश्वरः नारसिंहपुः श्रीमान् केशवः पुरुषोत्तमः"), ["योगविदां नेता"]);
  // भूतादिः is inside स्थाणुर्भूतादिर्निधिरव्ययः.
  assert.deepEqual(check(4, "सर्वः शर्वः शिवः स्थाणुर्निधिरव्ययः संभवो भावनो भर्ता प्रभवः प्रभुरीश्वरः"), ["भूतादिः"]);
});

test("every single name left out is reported, and only that one", () => {
  for (const [id, list] of Object.entries(names)) {
    const { lines } = findVerse(id)!;
    const parts = partsOf(lines, list).flat();
    list.forEach((name, i) => {
      const said = parts.filter((p) => p.name !== i);
      const text = said.map((p, k) => (k > 0 && said[k - 1].position !== p.position ? " " : "") + p.text).join("");
      // The checker does not tell श from स, so it cannot know which of सर्वः and शर्वः was said.
      const expected = name.word === "सर्वः" ? "शर्वः" : name.word;
      assert.deepEqual(check(Number(id.split("-")[2]), text), [expected], `${id}: ${text}`);
    });
  }
});
