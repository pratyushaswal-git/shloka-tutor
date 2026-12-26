# Shloka Tutor

Learn the Hanuman Chalisa, the Vishnu Sahasranamam and a Bhagavad Gita shloka by heart. Listen to a verse, recite it, and see which words you missed or changed.
Read it in ten scripts: Devanagari, Roman, Bengali, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Tamil or Telugu.
The Chalisa, the Gita shloka and the 94 names in the first ten shlokas of the Sahasranamam have meanings in Hindi, English and nine more languages:
Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil and Telugu. If you skip a name there, the app tells you which one.

**Ask about a verse with your voice**, in any of those languages, and hear the answer. It answers only from the checked meaning of that verse,
and says so when the meaning does not cover your question.

Each verse has three steps: read along, fill the gaps, then recite from memory. Words you miss come back for practice.
Progress is saved only on your device.
Built for the Sarvam Year-End Hackathon, "Learn a New Skill" track.

**Try it:** https://shloka-tutor.vercel.app/

<p>
  <img src="docs/phone-sahasranamam.jpg" width="240" alt="Vishnu Sahasranamam on a phone, with 108 beads showing progress">
  <img src="docs/phone-missed-word.jpg" width="240" alt="A Chalisa verse recited from memory, with the missed word marked">
</p>

![The Hanuman Chalisa on a laptop, with one missed word marked](docs/laptop-chalisa.jpg)

## Sarvam products used

- **Bulbul** (`bulbul:v4-flash`, voice `ishita_hi_devotional`) reads the verse aloud. The audio is made once by `npm run audio` and saved in `public/audio`.
  It also speaks the answers to questions, in the language you choose.
- **Saaras** (`saaras:v4`, verbatim) writes down what you recited, in Hindi or Sanskrit.
- **Sarvam 105B** (`sarvam-105b`) explains many of the Chalisa verses simply, using only the meaning and word list in `lib/meanings.ts`.
  Explanations are made by `npm run explain`, saved in `lib/explanations.json`, and labelled as AI-written.
  It also translated the meanings into nine languages (`npm run translate`, saved in `public/meanings`). A second pass reviews each one,
  but no person has checked them, and the app says so. Its chat version (`sarvam-105b-conversations`) answers questions live.
- **Dictate** writes down your question, without the "um"s.
- **Prism** (`sarvam-prism`) checks each answer against the verse's meaning. An answer it does not support is not shown.

How a question is answered: `app/api/ask/route.ts` and `lib/ask.ts`.

It checks words, not pronunciation: vowel length and similar sounds are not judged.

## Text credits

The 108 shlokas in `lib/sahasranamam.json` are from [Sanskrit Wikisource](https://sa.wikisource.org/wiki/विष्णुसहस्रनामस्तोत्रम्‌)
(revision 413443), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: verse numbers, speaker lines
and editor's notes were removed. That file stays under the same licence.

Gita 2.47 in `lib/gita.json` is also from Sanskrit Wikisource, under the same licence: the
[text with Shankara's commentary](https://sa.wikisource.org/wiki/भगवद्गीताभाष्यम्_-श्रीशङ्करकृतम्) (revision 92507). The verse number and punctuation were removed.

## Setup

Needs Node.js 24 or later and a Sarvam API key.

1. `npm install`
2. Copy `.env.example` to `.env` and add your key.
3. `npm run dev`, then open http://localhost:3000

`npm test` runs the tests. They need no key. After adding a verse to `lib/verses.ts` and
`lib/meanings.ts`, run `npm run audio`, `npm run explain` and `npm run translate`, and read the new
explanation before publishing it.
