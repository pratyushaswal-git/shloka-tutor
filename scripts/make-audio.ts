// Reads each verse aloud with Bulbul and saves it, so listening is instant and free per play.
// Run `npm run audio` after adding a verse, or `npm run audio -- --force` to redo them all.
import { existsSync, writeFileSync } from "node:fs";
import { compare } from "../lib/compare.ts";
import { sarvam } from "../lib/sarvam.ts";
import { verses, type Verse } from "../lib/verses.ts";

const TRIES = 5;
const force = process.argv.includes("--force");

async function read(verse: Verse) {
  const { audios } = await sarvam().textToSpeech.convert({
    // Never end with ॥: Bulbul then adds a "त" sound to the last word.
    text: verse.lines.join("। ") + "।",
    language_code: "hi-IN",
    model: "bulbul:v3",
    pace: 0.85,
    output_audio_codec: "mp3",
  });
  return Buffer.from(audios[0], "base64");
}

/** Listen back with Saaras, so a misread verse is never saved. */
async function listenBack(verse: Verse, audio: Buffer) {
  const { transcript } = await sarvam().speechToText.transcribe({
    file: { data: audio, filename: "verse.mp3", contentType: "audio/mpeg" },
    model: "saaras:v4",
    mode: "verbatim",
    language_code: verse.listenIn,
  });
  const { lines, extra } = compare(verse.lines, transcript);
  const ok = extra.length === 0 && lines.flat().every((w) => w.status === "ok");
  return { ok, transcript };
}

for (const verse of verses) {
  const file = `public/audio/${verse.id}.mp3`;
  if (existsSync(file) && !force) continue;

  let saved = false;
  // Bulbul reads a little differently each time, so a bad take is worth retrying.
  for (let i = 1; i <= TRIES && !saved; i++) {
    const audio = await read(verse);
    const { ok, transcript } = await listenBack(verse, audio);
    console.log(ok ? "saved" : "rejected", verse.id, `(take ${i})`, transcript);
    if (ok) writeFileSync(file, audio);
    saved = ok;
  }
  if (!saved) throw new Error(`No good take of ${verse.id} in ${TRIES} tries`);
}
