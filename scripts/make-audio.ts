// Reads each verse aloud with Bulbul and saves it, so listening is instant and free per play.
// Run `npm run audio` after adding a verse, or `npm run audio -- --force` to redo them all.
import { existsSync, writeFileSync } from "node:fs";
import { sarvam } from "../lib/sarvam.ts";
import { verses } from "../lib/verses.ts";

const force = process.argv.includes("--force");

for (const verse of verses) {
  const file = `public/audio/${verse.id}.mp3`;
  if (existsSync(file) && !force) continue;
  const { audios } = await sarvam().textToSpeech.convert({
    text: verse.lines.join("। ") + "॥",
    language_code: "hi-IN",
    model: "bulbul:v3",
    pace: 0.85,
    output_audio_codec: "mp3",
  });
  writeFileSync(file, Buffer.from(audios[0], "base64"));
  console.log("saved", file);
}
