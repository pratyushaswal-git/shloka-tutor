// Finds when each word is said in the saved recordings, so tapping a word can play just that word.
// Run `npm run timings` after `npm run audio`. It only does what is missing: to redo a verse, delete it from the file.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { align, splitWords } from "../lib/compare.ts";
import { everything } from "../lib/readings.ts";
import { sarvam } from "../lib/sarvam.ts";
import type { Verse } from "../lib/verses.ts";
import { inParallel } from "./in-parallel.ts";

const FILE = "lib/timings.json";
type Span = [start: number, end: number];
const saved: Record<string, Span[]> = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const round = (n: number) => Math.round(n * 100) / 100;

async function time(verse: Verse) {
  if (saved[verse.id]) return;
  const response = await sarvam().speechToText.transcribe({
    file: { data: readFileSync(`public/audio/${verse.id}.mp3`), filename: "verse.mp3", contentType: "audio/mpeg" },
    model: "saaras:v4",
    mode: "verbatim",
    language_code: verse.listenIn,
    timestamp_granularity: "word",
  });
  const heard = (response.words ?? []).filter((w) => splitWords(w.text).length > 0);
  const want = verse.lines.flatMap(splitWords);
  const spans: Span[] = [];
  let j = 0;
  for (const { used, took } of align(want, heard.map((w) => w.text))) {
    if (used > 0 && took === 0) throw new Error(`${verse.id}: Saaras did not hear ${want[spans.length]}`);
    const [first, last] = [heard[j], heard[j + took - 1]];
    if (used > 0) {
      if (first.start == null || last.end == null) throw new Error(`${verse.id}: no time for ${first.text}`);
      // A little room around the word, without letting in the words beside it.
      const start = Math.max(first.start - 0.05, heard[j - 1]?.end ?? 0);
      const end = Math.min(last.end + 0.15, heard[j + took]?.start ?? Infinity);
      // Words that Saaras wrote as one are played together.
      for (let k = 0; k < used; k++) spans.push([round(start), round(end)]);
    }
    j += took;
  }
  saved[verse.id] = spans;
}

try {
  await inParallel(everything, 5, time);
} finally {
  const inOrder = everything.flatMap((v) => (saved[v.id] ? [`  "${v.id}": ${JSON.stringify(saved[v.id])}`] : []));
  writeFileSync(FILE, `{\n${inOrder.join(",\n")}\n}\n`);
}
