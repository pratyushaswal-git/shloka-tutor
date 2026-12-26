import assert from "node:assert/strict";
import { test } from "node:test";
import { scripts, toScript } from "./script.ts";
import { verses } from "./verses.ts";

const linesOf = (id: string) => verses.find((v) => v.id === id)!.lines;
const chalisa = linesOf("hanuman-chalisa-1");
const gita = linesOf("gita-2-47");

test("writes verses in Roman letters", () => {
  assert.deepEqual(chalisa.map((l) => toScript(l, "roman", false)), [
    "jay hanumaan gyaan gun saagar",
    "jay kapees tihun lok ujaagar",
  ]);
  assert.deepEqual(gita.map((l) => toScript(l, "roman", true)), [
    "karmanyevaadhikaaraste maa phaleshu kadaachana",
    "maa karmaphalaheturbhoormaa te sango’stvakarmani",
  ]);
});

test("writes verses in Tamil letters", () => {
  assert.deepEqual(chalisa.map((l) => toScript(l, "tamil", false)), [
    "ஜய் ஹனுமான் ஜ்ஞான் கு³ன் ஸாக³ர்",
    "ஜய் கபீஸ் திஹுன் லோக் உஜாக³ர்",
  ]);
  assert.deepEqual(gita.map((l) => toScript(l, "tamil", true)), [
    "கர்மண்யேவாதி⁴காரஸ்தே மா ப²லேஷு கதா³சன",
    "மா கர்மப²லஹேதுர்பூ⁴ர்மா தே ஸங்கோ³’ஸ்த்வகர்மணி",
  ]);
});

test("leaves no Devanagari behind and keeps every word", () => {
  for (const verse of verses)
    for (const line of verse.lines)
      for (const { id: script } of scripts.slice(1)) {
        const written = toScript(line, script, verse.listenIn === "sa-IN");
        assert.doesNotMatch(written, /[\u0900-\u097F]/);
        // Every character is one that Unicode has given a meaning.
        assert.doesNotMatch(written, /\p{Cn}/u);
        assert.equal(written.split(" ").length, line.split(" ").length);
      }
});

test("writes well-known words as they are printed in other scripts", () => {
  const printed = [
    ["bengali", "नारायणः कृष्णो विष्णुः", "নারায়ণঃ কৃষ্ণো বিষ্ণুঃ"],
    ["gujarati", "जय हनुमान ज्ञान", "જય હનુમાન જ્ઞાન"],
    ["gurmukhi", "राम सङ्ग हनुमंत", "ਰਾਮ ਸਙ੍ਗ ਹਨੁਮੰਤ"],
    ["kannada", "विष्णुः कृष्णो धर्म", "ವಿಷ್ಣುಃ ಕೃಷ್ಣೋ ಧರ್ಮ"],
    ["malayalam", "धर्म भगवान् विष्णुः", "ധർമ ഭഗവാൻ വിഷ്ണുഃ"],
    ["odia", "नारायणः विष्णुः यज्ञ", "ନାରାୟଣଃ ବିଷ୍ଣୁଃ ଯଜ୍ଞ"],
    ["telugu", "विश्वं विष्णुः जय हनुमान", "విశ్వం విష్ణుః జయ హనుమాన"],
  ] as const;
  for (const [script, text, expected] of printed) assert.equal(toScript(text, script, true), expected);
});
