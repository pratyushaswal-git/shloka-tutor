// Reads each verse aloud with Bulbul and saves it, so listening is instant and free per play.
// Run `npm run audio` and then `npm run timings` after adding a verse, or `npm run audio -- --force` to redo them all.
import { existsSync, writeFileSync } from "node:fs";
import { compare } from "../lib/compare.ts";
import { sarvam } from "../lib/sarvam.ts";
import { inParallel } from "./in-parallel.ts";
import { everything } from "../lib/readings.ts";
import type { Verse } from "../lib/verses.ts";

const TRIES = 6;
const force = process.argv.includes("--force");

/** Respelled for the voice only, where it stumbles on the real spelling. The app still shows the real text. */
const spoken: Record<string, string> = {
  "vishnu-sahasranamam-43": "रामो, विरामो, विरजो, मार्गो, नेयो, नयो, अनयः। वीरः, शक्तिमतां श्रेष्ठो, धर्मो, धर्मविदुत्तमः",
  "vishnu-sahasranamam-60": "भगवान् भगहाआनन्दी वनमाली हलायुधः। आदित्यो ज्योतिरादित्यः सहिष्णुर्गतिसत्तमः",
  "vishnu-sahasranamam-64": "अनिवर्ती निवृत्तात्मा संक्षेप्ता क्षेमकृच्छिवः। श्रीवत्सवक्षाः श्रीवासः श्रीपतिः श्रीमतां वरः",
  "vishnu-sahasranamam-98": "अक्रूरः पेशलो दक्षो दक्षिणः क्षमिणां वरः। विद्वत्तमो वीतभयः पुण्यश्रवणकीर्तनः",
  "aditya-hridayam-13": "व्योमनाथस्तमोभेदी ऋग् यजुस् साम पारगः। घनवृष्टिरपां मित्रो विन्ध्यवीथी प्लवंगमः",
  "aditya-hridayam-28": "एतच्छ्रुत्वा महातेजा नष्टशोकोऽभवत् तदा। धारयामास, सुप्रीतो राघवः प्रयतात्मवान्",
  "vishnu-opening-1": "शुक्लाम्बरधरं विष्णुं शशि वर्णं चतुर्भुजम्। प्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये",
  "vishnu-dhyanam-1": "क्षीरोदन्वत् प्रदेशे शुचिमणि विलसत् सैकते मौक्तिकानां। माला क्लिप्तासनस्थः स्फटिकमणिनिभैर्मौक्तिकैर्मण्डिताङ्गः। शुभ्रैरभ्रैरदभ्रैरुपरिविरचितैर्मुक्तपीयूषवर्षैः। आनन्दी नः पुनीयादरिनलिनगदाशङ्खपाणिर्मुकुन्दः",
  "hanuman-chalisa-12": "रघुपति कीन् ही बहु त बड़ाई। तुम मम प्रिय भरतहि सम भाई",
};

async function read(verse: Verse) {
  const { audios } = await sarvam().textToSpeech.convert({
    // Never end with ॥: Bulbul then adds a "त" sound to the last word.
    text: (spoken[verse.id] ?? verse.lines.join("। ").replaceAll("-", " ")) + "।",
    language_code: "hi-IN",
    model: "bulbul:v4-flash",
    speaker: "ishita_hi_devotional",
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

async function record(verse: Verse) {
  const file = `public/audio/${verse.id}.mp3`;
  if (existsSync(file) && !force) return;

  // Bulbul reads a little differently each time, so a bad take is worth retrying.
  for (let i = 1; i <= TRIES; i++) {
    const audio = await read(verse);
    const { ok, transcript } = await listenBack(verse, audio);
    console.log(ok ? "saved" : "rejected", verse.id, `(take ${i})`, transcript);
    if (ok) return writeFileSync(file, audio);
  }
  throw new Error(`No good take of ${verse.id} in ${TRIES} tries`);
}

await inParallel(everything, 4, record);
