import assert from "node:assert/strict";
import { test } from "node:test";
import { toScript } from "./script.ts";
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
      for (const script of ["roman", "tamil"] as const) {
        const written = toScript(line, script, verse.listenIn === "sa-IN");
        assert.doesNotMatch(written, /[\u0900-\u097F]/);
        assert.equal(written.split(" ").length, line.split(" ").length);
      }
});
