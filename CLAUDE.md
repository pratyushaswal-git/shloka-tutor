# Shloka Tutor

@AGENTS.md

Helps someone learn the Hanuman Chalisa by heart: listen, recite from memory, see which words were missed.
Entry for the Sarvam Year-End Hackathon ("Learn a New Skill" track). Submissions close 12 AM IST, 30 Dec 2026.

- **Plan:** [PLAN.md](PLAN.md). Finish, check and push one phase before starting the next.
- **Live:** https://shloka-tutor.vercel.app/ (Vercel deploys every push to `main`)
- **After each phase:** tick PLAN.md and add a Session Log entry (scope · changes · verified · open).

## Rules

- `SARVAM_API_KEY` is read only on the server. Never print, commit or send it to the browser.
- Verse text must match a published source. Never let a model write or correct it.
- Do not send `keyterms` to Saaras when checking a recitation: hinting the verse can hide mistakes.
- Do not end Bulbul text with ॥: it adds a "त" sound to the last word.
- Do not use Sarvam's transliteration API for verses: it changes words. Use `lib/script.ts`.
- Sarvam 105B may explain only the meaning in `lib/verses.ts`. Read every new explanation before publishing.
- The app checks words, not pronunciation. Do not claim more than that.

## Commands

- `npm run dev` · `npm test` · `npm run lint` · `npm run build`
- `npm run audio` after adding a verse; it listens back and refuses a misread verse
- `npm run explain` after adding a verse

## Session Log

### Session 2 (25 Dec 2026): Phase 2

**Scope:** help people understand a verse, and read it without knowing Devanagari.

**Changes**
- Verses, results and "Saaras heard" can be read in Devanagari, Roman or Tamil letters.
- "What does it mean?" shows the meaning, hard words, and an explanation by Sarvam 105B, in Hindi or English.
- Letters are converted by fixed rules in `lib/script.ts`. Sarvam's transliteration API turned "उजागर" into "Ubah",
  garbled Gita 2.47, and does not support Hindi to Tamil.

**Verified:** tests, lint and build; script switching, a half recitation and both meaning languages in a phone-sized browser.

**Open**
- Claude wrote the meanings and word lists. They need checking against a trusted book.
- The Tamil spelling needs checking by a Tamil reader.

### Session 1 (25 Dec 2026): Phases 0 and 1

**Scope:** from an empty folder to a live app tested with a real voice.

**Changes**
- Phase 0: Next.js app; Bulbul reads two verses, Saaras transcribes, words are compared and marked.
- Phase 1: audio saved ahead of time, limits on `/api/check`, message for silent recordings, deployed on Vercel.
- Fixed Bulbul saying "उजागरत" for "उजागर". Cause: the text ended in ॥ (6 of 6 tries with it, 0 of 30 without).
  The checker had been set to accept "उजागरत"; it now marks it wrong.

**Verified: recitation by a person on the live site**

| # | Test | Result |
|---|---|---|
| 1 | Play the Chalisa audio | **Failed:** last word said as "Ujagarat". Fixed after this test |
| 2 | Chalisa, normal | 10 of 10 |
| 3 | Chalisa without गुन | गुन marked missed |
| 4 | Chalisa with नागर for सागर | Marked wrong |
| 5 | Chalisa, sung | 10 of 10 |
| 6 | Gita 2.47, normal | 8 of 8 |
| 7 | Gita 2.47 without कदाचन | कदाचन marked missed |
| 8 | Text hidden while reciting | Worked |
| 9 | Silence | Asked to try again |

**Open**
- Real background noise is untested. With heavy added noise, some correct words were marked wrong.
- Only one person has tested so far.
- The new Chalisa audio was checked by Saaras, but not yet by ear.
