# Shloka Tutor

Learn the Hanuman Chalisa, the Vishnu Sahasranamam, the Aditya Hridayam and 12 Bhagavad Gita shlokas by heart. Listen to a verse, recite it from memory, and see which words you missed or changed — or open **reading mode** for your daily paath.

Built for the **Sarvam Year-End Hackathon** ("Learn a New Skill" track). No sign-up required; progress stays on your device.

**Try it:** https://shloka-tutor.vercel.app/

<p>
  <img src="docs/phone-sahasranamam.jpg" width="200" alt="Vishnu Sahasranamam on a phone, with 108 beads showing progress">
  <img src="docs/phone-reading.jpg" width="200" alt="The Hanuman Chalisa in reading mode on a phone, with one word tapped to hear it and see its meaning">
  <img src="docs/phone-missed-word.jpg" width="200" alt="A Hanuman Chalisa verse recited from memory, with the missed word marked">
  <img src="docs/phone-question.jpg" width="200" alt="A spoken question, How far is the sun, answered in Hindi from the meaning of the verse">
</p>

![The Hanuman Chalisa on a laptop, with one missed word marked](docs/laptop-chalisa.jpg)

![The Aditya Hridayam in dark reading mode on a laptop, showing the left control panel and opening Gayatri mantra](docs/laptop-reading-aditya.jpg)

*Progress numbers shown in the screenshots are sample data.*

## Texts included

| Text | Verses | Learn mode | Reading mode | Meanings |
|---|---|---|---|---|
| **Hanuman Chalisa** | 43 (2 opening dohas, 40 chaupais, 1 closing doha) | Yes | Yes, with Shri Ram Stuti before it | Hindi, English + 9 AI-translated languages |
| **Vishnu Sahasranamam** | 108 shlokas | Yes | Yes, with opening, dhyanam & closing prayers | 94 names in shlokas 1–10 (Hindi, English + 9 AI-translated) |
| **Aditya Hridayam** | 31 shlokas | Yes | Yes, with Gayatri mantra before it | Hindi, English + 9 AI-translated languages |
| **Bhagavad Gita** | 12 shlokas (2.23, 2.47, 2.48, 2.62, 2.63, 3.21, 4.7, 4.8, 6.5, 9.22, 9.26, 18.66) | Yes | — | Hindi, English + 9 AI-translated languages |

## Features

- **Learn mode (3 steps per verse):** read along → fill the gaps → recite from memory. A mala tracks your progress (one bead per verse; 108 beads for the Sahasranamam), missed words come back for practice, and a wrongly flagged word can be tapped to mark it right. If you skip a name in Sahasranamam shlokas 1–10, the app tells you which one.
- **Reading mode:** a whole text on one page with traditional prayers before and after. Press **Play** to listen continuously with word-by-word highlighting and auto-scroll (which yields if you scroll away yourself). Tap any word to pause, hear just that word (normal or slow), see its meaning, and resume from the same spot. Text size, script, meaning language, and a **dark page** for pre-sunrise paath live under **Aa** (or in the left control panel on laptops).
- **Voice Q&A:** ask a spoken question about a verse in any of the 11 supported languages and hear the answer read back. Answers use only the checked meaning of that verse; unsupported questions are declined.
- **10 scripts, 11 meaning languages:** verses render in **Devanagari, Roman, Bengali, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Tamil and Telugu** using deterministic letter rules (`lib/script.ts`, `lib/indic.ts`). Meanings and names are available in **Hindi and English** (human-checked) plus **Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil and Telugu** (translated by Sarvam 105B, clearly labelled as not checked by a person).
- **Mobile-first polish:** consistent top-right **Learn | Read** switch across phone and laptop views, custom accessible dropdowns, dark-mode contrast and safe-area padding, a 6-slide first-time tour (reopenable from `?`), and clear messages for silence, blocked microphones, background noise, or lost connections.

## Sarvam products used

| Product | Model / mode | What it does |
|---|---|---|
| **Bulbul** | `bulbul:v4-flash`, `ishita_hi_devotional` | Pre-generated verse recordings in `public/audio`, plus live spoken answers to voice questions in the user's chosen language. |
| **Saaras** | `saaras:v4` (`verbatim`, no `keyterms`) | Transcribes recitations for word-level checking (`lib/compare.ts`) without hinting the verse. Its word timestamps power tap-to-hear and live playback highlighting (`lib/timings.json`). |
| **Sarvam 105B** | `sarvam-105b` & `sarvam-105b-conversations` | Generates offline verse explanations (`lib/explanations.json`, labelled AI-written), translates checked meanings into 9 Indian languages (`public/meanings`, flagged unreviewed by a person), and answers live voice questions strictly from checked meanings. |
| **Dictate** | `dictate.transcribe` | Transcribes spoken questions cleanly, dropping filler words. |
| **Prism** | `sarvam-prism` | Verifies every live Q&A answer against the verse's checked meaning (`noul >= 0.8`). Unsupported answers are not shown. |

**Deliberate guardrails:**
- **No `keyterms` for Saaras** when checking recitations — hinting the verse can hide real mistakes.
- **No Sarvam transliteration API** for verses — it altered words (e.g. `उजागर` became `"Ubah"`), so verses use fixed letter rules in `lib/script.ts`.
- **No Sarvam Translate** for meanings/answers — it misgendered Hanuman, Krishna and Vishnu, so translations use Sarvam 105B with explicit instructions.
- **No trailing `॥` sent to Bulbul** — double danda caused a trailing `"त"` sound on the last word.
- **Word checking, not pronunciation:** vowel length and similar sounds are not judged, and the app does not claim otherwise.

## How it works

- **Recitation check (`app/api/check/route.ts`, `lib/compare.ts`):** accepts a short recording (≤1.5 MB, rate-limited), transcribes verbatim with Saaras, and aligns words against the published Devanagari text handling Sanskrit sandhi, joined compounds, and old Awadhi spellings (`महाबीर`/`महावीर`, `तुम्हरे`/`तुम्हारे`).
- **Voice Q&A (`app/api/ask/route.ts`, `lib/ask.ts`):** accepts a spoken question + language (rate-limited) → Dictate transcribes → Sarvam 105B answers strictly from checked meanings (retries once on refusal/garble) → Prism verifies support → Sarvam 105B translates (preserving male respectful forms) → Bulbul speaks the answer.

## Text credits

- **Hanuman Chalisa** (`lib/chalisa.json`): from [shlokam.org](https://shlokam.org/shloka/hanuman-chalisa.htm).
- **Vishnu Sahasranamam** (`lib/sahasranamam.json`): 108 shlokas from [Sanskrit Wikisource](https://sa.wikisource.org/wiki/विष्णुसहस्रनामस्तोत्रम्‌) (revision 413443), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Verse numbers, speaker lines and editor's notes were removed. That file stays under the same licence.
- **Bhagavad Gita** (`lib/gita.json`): 12 shlokas from Sanskrit Wikisource (CC BY-SA 4.0) — the [text with Shankara's commentary](https://sa.wikisource.org/wiki/भगवद्गीताभाष्यम्_-श्रीशङ्करकृतम्) (revision 92507), and 18.66 from [Bhishma Parva 42](https://sa.wikisource.org/wiki/महाभारतम्-06-भीष्मपर्व-042) (revision 52777). Verse numbers and punctuation were removed.
- **Aditya Hridayam** (`lib/aditya.json`): [Yuddha Kanda 105](https://sa.wikisource.org/wiki/रामायणम्/युद्धकाण्डम्/सर्गः_१०५) of the Valmiki Ramayana on Sanskrit Wikisource (CC BY-SA 4.0). Verse numbers were removed, and one slip in shloka 26 (`विजयिष्यति` for `विजयिष्यसि`) was corrected from other copies.
- **Prayers** (`lib/prayers.json`): traditional; sources are listed at the end of each reading.

## Setup

Needs **Node.js 24+** and a Sarvam API key (`SARVAM_API_KEY` stays server-only).

1. `npm install`
2. Copy `.env.example` to `.env` and add `SARVAM_API_KEY`.
3. `npm run dev`, then open http://localhost:3000.

### Commands

| Command | Purpose |
|---|---|
| `npm test` | Runs all 33 tests (no API key needed: script conversion, omission checks, name splitting, playback timings, limits, translations) |
| `npm run lint` | ESLint check |
| `npm run build` | Production Next.js build |
| `npm run audio` | Generates Bulbul audio for new verses and checks each back with Saaras |
| `npm run timings` | Generates Saaras word timestamps (`lib/timings.json`) |
| `npm run explain` | Generates Sarvam 105B explanations (`lib/explanations.json`) — review before publishing |
| `npm run translate` | Translates checked meanings into 9 languages (`public/meanings`) |
