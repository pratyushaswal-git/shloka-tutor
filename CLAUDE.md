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
- Sarvam 105B may explain only the meaning in `lib/meanings.ts`. Read every new explanation before publishing.
- Do not use Sarvam Translate for these texts: it made Hanuman and Vishnu "she". Use `npm run translate` (105B).
- Answers to questions may use only the checked meaning, and Prism must support them (`lib/ask.ts`).
- The app checks words, not pronunciation. Do not claim more than that.

## Commands

- `npm run dev` · `npm test` · `npm run lint` · `npm run build`
- `npm run audio` after adding a verse; it listens back and refuses a misread verse
- `npm run timings`, `npm run explain` and `npm run translate` after adding a verse

## Session Log

### Session 15 (26 Dec 2026): own dropdowns, and slides for first-time visitors

**Scope:** two requests from Pratyush, on top of the closed feature list.

**Changes**
- The browser's dropdowns are replaced by our own (`app/select.tsx`), in every place they were used.
- Six slides on how to use the app open on the first visit (`app/tour.tsx`). Letters and meanings can be chosen on the first one.
  Anyone with something saved on the device does not get them. The "?" next to the name opens them again.
- On phones, the reading settings stay open while a text is playing.

**Verified** (production build, simulated sizes: 320, 390 and 1280 px)
- Slides: next, back, swipe, skip with Escape, not shown again, dark page. They fit 320 x 640 px in four scripts.
- Dropdowns: tap, tap outside, second tap, arrow keys, typing a name, Escape, and an open list while the page scrolls with the voice.
- The earlier checks again: a verse learnt in three steps, a missed word, a spoken question, 30 page views.

**Open:** real phones, above all an iPhone. The slides are in English only.

**Release:** `release/4-play`, 28 Dec, 5 PM.

### Session 14 (26 Dec 2026): Gita shlokas finished, laptop layout for reading

**Changes**
- Pratyush approved the 11 Gita meanings, so there are now 12 Gita shlokas, in Learn only. Word times and nine translations made.
- Claude read all 99 new translations and had 15 redone. Nine still had small mistakes, which Claude corrected by hand (Bengali, Gujarati,
  Marathi, Tamil). No person who reads these languages has checked them.
- Reading mode on laptops has a left panel like Learn (`app/reader-panel.tsx`): text, Play, text size, letters, meanings, light or dark page.
  The right side is only the text. Asked for by Pratyush. Phones keep the bar at the top.
- Changing the text size or letters keeps the reader's place.
- Fixed: on Android, "Aa" closed as soon as it was opened partway down a text. It now opens over the text. Also added to `release/2-reading`.

**Verified** (production build, simulated phone and laptop sizes)
- Saved recordings of all 12 Gita shlokas: every word right. Questions about two were answered, and an unrelated one was declined.
- The panel at 1024, 1280 and 1440 px, light and dark, while playing, and with a word tapped. Place kept on phone and laptop.

**Open:** nobody has recited the new shlokas or listened to their recordings yet. `gita-waiting` is no longer needed.

**Release:** `release/4-play`, 28 Dec, 5 PM. Name the Gita shlokas and the laptop layout in the changelog too.

### Session 13 (26 Dec 2026): the app is complete on this computer

**Scope:** finish the last development work, then only fixes.

**Changes**
- App icon (`app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`) and a picture for shared links (`app/opengraph-image.png`).
- No web app manifest on purpose: a reading page saved to the home screen would open the start page instead.
- README pictures retaken, with one of a voice question. The progress in them is sample data.

**Verified:** the production build, driven like a user with saved recordings as the microphone
- Chaupai 1 through all three steps: learnt, and still learnt after a reload. A skipped word was caught, on phone and laptop sizes.
- A spoken question was answered. Play lit up words in all three texts, and tapping a word opened its help.
- 30 pages at 320, 375 and 1280 px, in seven scripts: nothing runs off the side, and no errors in the console.

**Open:** real phones, real voices for questions, people who read the nine languages, the demo video and the submission.

### Session 12 (26 Dec 2026): play a whole paath

**Scope:** Pratyush chose this as the last feature before the submission.

**Changes**
- Play in reading mode recites from the first verse on the screen to the end (`app/use-paath.ts`), and each word lights up (`lib/playback.ts`).
- The page scrolls with the voice. If the reader scrolls away it stays where they put it, until the spoken word is back in view.
- Tapping a word pauses the recitation and gives the usual help. Continue goes on from the same word.
- The next recording is fetched early. There is a 0.7 second breath between verses, because the recordings end with the last word.

**Verified**
- A test plays every recording's times: every word lights up, in order.
- In a browser: pause and continue (also between two verses), tapping a word, scrolling away and back, pausing from outside the page,
  a sound that cannot play, and the Aditya Hridayam to its end (fast-forwarded). Looked at 320 px dark, 375 px and laptop width.

**Open**
- Pratyush listened on 26 Dec: the light matches the voice. They closed the feature list: only fixes from here.
- Real phones: playing on by itself, headphones, and a locked screen. On a locked screen it skips the breath, so the phone does not stop it.

**Release:** `release/4-play`, scheduled for 28 Dec, 5 PM.

### Session 11 (26 Dec 2026): reading mode, and the Aditya Hridayam

**Scope:** Pratyush wants to use the app for their own daily paath: read a whole text, and tap a hard word for help.

**Changes**
- Reading mode at `/read/chalisa`, `/read/sahasranamam` and `/read/aditya` (`app/reader.tsx`). The page is only the text.
- Tapping a word says it and opens a small sheet: Slow, the word's meaning, the verse's meaning, the whole verse, and a link to learn it.
- Prayers chosen by Pratyush (`lib/readings.ts`): Shri Ram Stuti before the Chalisa; a short opening, dhyanam and closing for the
  Sahasranamam; the Gayatri mantra before the Aditya Hridayam.
- Aditya Hridayam: 31 shlokas of Valmiki Ramayana, Yuddha Kanda 105, in both modes.
- Word sounds are cut from the saved recordings with Saaras word times (`scripts/make-timings.ts`, `lib/timings.json`).
- "Aa" has text size, letters, meanings and a dark page. The place is kept for the same day, and days read are counted on the device.
- Questions get a second try before the app says the meaning does not cover them: 1 good question in 10 had been declined.
- The texts are picked from a list, because four names no longer fit in a row.

**Verified**
- All 207 recordings have a time for every word. Saaras heard every word in the 55 new recordings.
- Leaving out any word of the Aditya Hridayam is noticed. Saaras writes क्रतवः as कृतवः, so that spelling is accepted.
- Browser at 320 px (largest text, ten scripts), 375 px and laptop width, light and dark: no text runs off the side. Tapping, Slow, closing by
  scrolling, going to Learn and back to the same verse, and continuing the same day all work.
- The 19 spoken questions again after that change: 10 answered and 9 declined, as they should be.
- The message for sound that cannot play, simulated. Contrast: at least 5 to 1 for all text.

**Open**
- Pratyush approved the new texts and meanings on 26 Dec (`TEXTS_TO_CHECK.md`, kept out of git).
- Nobody has listened to the cut words or the new recordings yet. Saaras recognised 47 of 61 cut words heard alone.
- Keeping the screen on, and sound with the phone on silent, can only be checked on a real phone.
- The new meanings in nine languages are by 105B and not checked by a person. Six that failed its review are shown in English.
- The Sahasranamam prayers, and its shlokas 11 to 108, have no meanings, so none are shown.

**Releases:** develop on `reading`. Pratyush asked for the pushes to be scheduled, one step at a time, with 29 Dec for final touches only.
- `release/1-languages` went live on 26 Dec, 9:30 PM, because Pratyush asked for it early. A saved recitation (9 of 9) and a spoken question worked on the live site.
- `release/1b-questions` went live the same night: in Hindi, about 1 in 4 tries at "How far is the sun?" got no answer. Afterwards the live site answered 6 of 6.
- `release/2-reading` went live on 27 Dec, 8 AM, because Pratyush asked for it early. A saved recitation (6 of 6) and a spoken question worked live.
- `release/3-aditya` goes live on 28 Dec (morning): see PLAN.md.
- Scheduled runs merge each one into `main` from the `hackathon` folder and note it in `CHANGELOG.md`. Merge `main` back into `reading` after that.
- `gita-waiting` stays back until its meanings are approved.

### Session 10 (26 Dec 2026): ten languages, and questions by voice

**Scope:** reach more people, and use Sarvam live in the app. The leaderboard rules changed: products now have no maximum,
and count only when a feature really uses them.

**Changes**
- Seven more scripts by fixed rules (`lib/indic.ts`): Bengali, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Telugu. Ten in all.
- The 44 meanings and 94 names in nine more languages (`public/meanings`), made and reviewed by 105B, labelled as not checked by a person.
- Letters and meanings are picked from two lists, because pills no longer fit. Picking Telugu letters also picks Telugu meanings.
- Ask about this verse (`app/ask.tsx`, `/api/ask`): Dictate hears, 105B answers, Prism checks, 105B translates, Bulbul speaks.
  Limits: 10 questions per person in 10 minutes, 200 a day per server.
- Recording code is shared by reciting and asking (`app/use-recorder.ts`).

**Verified**
- 19 spoken questions in 11 languages, made with Bulbul: all 10 the meaning covers were answered, and all 9 others were declined.
  One Malayalam answer gave a wrong reason ("because it is far"). Answers took 1 to 3 seconds.
- In a phone-sized browser: a question, silence, a blocked microphone, a lost connection, and a recitation after the recorder change.
- All verses in the seven new scripts at 320 px: nothing runs off the side.

**Open**
- Nobody who reads these nine languages has checked them. Claude found mistakes the AI review had passed, so more are likely.
  Meanings that failed are null and shown in English.
- No real person or real phone has tried the questions yet.
- The account allows 60 chat requests a minute in all, so many people asking at once would see "Please ask again".
- `gita-waiting` needs `npm run translate` once its meanings are approved; until then one test fails there.

**Where things stand (26 Dec, afternoon)**
- Live: 8b43dc7, the Sahasranamam and the new design. The live checker marked a saved recording of shloka 1 fully right.
- Local branch `ready-to-push`: this session's work on top of that. Not pushed. Pratyush will say when.
- Local branch `gita-waiting`: the same, plus the 11 Gita shlokas, waiting for their meanings to be approved.

**Next**
1. Pratyush tries a few questions on the local app, then says push. Then check the live site with a real question.
2. New leaderboard update after that push: Saaras, Bulbul, Sarvam 105B, Dictate, Prism. Only Saaras has been counted so far.
   Our guess: the live app called only Saaras, and the others ran in scripts.
3. A commit pushed on each of 27, 28 and 29 Dec keeps the daily points.
4. Still to do: demo video, a phone test, 3 to 5 testers, readers for the new languages, and the final submission on 29 Dec.

### Session 9 (26 Dec 2026): background noise, README screenshots

**Scope:** make the app dependable and prepare the submission. Pratyush chose not to add more Sarvam products: the leaderboard counts 3, and the app uses 3.

**Changes**
- When more than a quarter of a verse is missed, the app also suggests a quieter place or holding the phone closer.
- Screenshots in `docs/`, shown in the README. The progress in them is sample data.

**Verified: 36 noisy copies of 12 saved recordings, checked by Saaras**

| Noise | Mild (15 dB) | Medium (7 dB) | As loud as the voice (0 dB) |
|---|---|---|---|
| Fan | 39 of 41 words | 39 of 41 | 28 of 41 |
| People talking | 31 of 31 | 31 of 31 | 27 of 31 |
| Bells | 36 of 36 | 36 of 36 | 36 of 36 |

- 4 readings with a word left out, at 3 noise levels: the missing word was caught all 12 times.
- `lib/compare.ts` was not changed. Loosening it could hide real mistakes.

**Open**
- The noise and the voice were both computer-made. A real person in a real noisy room is still untested.

### Session 8 (built 25 Dec 2026): visual design

**Scope:** the look of the app, phone first. Nothing pushed.

**Changes**
- A mala shows progress, one bead per verse (`app/mala.tsx`): yellow is learnt, a yellow ring is practise. 108 beads for the 108 shlokas.
- Each text has its own colours in `app/globals.css`: sindoor for the Chalisa, dark blue for the Sahasranamam, peacock green for the Gita.
- Verses are set in Tiro Devanagari Sanskrit and Tiro Tamil; everything else in Anek Devanagari.
- Listen and Recite stay at the bottom of the screen. Recite fills up to show the 28 seconds left.
- A missed or changed word says so under the word itself.
- A lost connection now says what to do. Before, it showed the browser's own "Failed to fetch".
- After Pratyush looked at it on a laptop: the full name of each text is shown, the verse table opens from an "All 43 verses" button,
  and buttons show the hand pointer.
- Recite is now in the text's own colour, not yellow. In the verse table every circle has an outline, and learnt ones are filled.
  Yellow is used only on the beads and the practise button.

**Verified** (browser at phone sizes, not a real phone)
- All 163 verses in 3 scripts at 320 px: nothing runs off the side. Very long words break across lines without a hyphen.
- A recording with one name left out, then a full one, through the real Saaras check.
- Messages for a blocked microphone and a lost connection, both simulated.
- Contrast measured in all three texts: button and table text at least 6.3 to 1, outlines at least 3.3 to 1.
- Pratyush looked at it on a laptop and asked for the changes above. They have not yet seen the last colour changes.

**Open**
- Try it on a real iPhone and Android phone.
- The Gita screen was not looked at after the last colour changes, only measured.

**Where things stand (early 26 Dec)**
- Phase 3 went out at 12:09 AM as c57ba3f. The live checker marked a saved recording of chaupai 40 fully right.
- Local branch `ready-to-push`: the Sahasranamam, the names and the new design, on top of c57ba3f.
- Local branch `gita-waiting`: the same, plus the 11 new Gita shlokas, waiting for their meanings to be approved.
- `backup-dec-25` is a full copy from before the move. `phase-4` and `phase-4-ready` are older snapshots. Push none of these three.

**Next (26 Dec)**
1. Push `ready-to-push` to `main` when Pratyush says so, then check the live site.
2. Leaderboard answers and the X posts, sent before 8 PM.
3. Then background noise, and 3 to 5 people trying it on their own phones.

### Session 7 (built 25 Dec 2026): Gita shlokas, Chalisa first

The 11 new shlokas are on the local branch `gita-waiting` until their meanings are approved. Only 2.47 is published.

**Scope:** requests from Pratyush after their voice test.

**Changes**
- Order in the app: Chalisa, Sahasranamam, Gita. It opens on Chaupai 1.
- 11 more Gita shlokas (2.23, 2.48, 2.62, 2.63, 3.21, 4.7, 4.8, 6.5, 9.22, 9.26, 18.66), 12 of the 700.
- Text from Sanskrit Wikisource (`lib/gita.json`), credited in the app and README.

**Verified**
- 11 texts were compared with a second Wikisource copy: 10 match, and 2.63 differs only by a typing slip there. 18.66 has one source.
- Leaving out any word is noticed. Saaras heard every word in each saved recording.

**Open**
- Pratyush to check the 11 new meanings (`GITA_TO_CHECK.md`, kept out of git). Do not publish them before that.
- 105B explanations for these are hidden: they only repeated the meaning, and some changed who is speaking.
- Nobody has recited these or listened to the recordings yet.

### Session 6 (built 25 Dec 2026): a better voice

**Scope:** replace the Bulbul v3 recordings, which Pratyush found poorly pronounced.

**Changes**
- All 152 recordings remade with `bulbul:v4-flash`, voice `ishita_hi_devotional`. Pratyush chose it from samples of 3 verses.
- Shlokas 43, 60, 64, 98 and Chalisa 12 are respelled for the voice only (`spoken` in `scripts/make-audio.ts`). The app shows the real text.
- The old recordings are in `voice-samples/backup-bulbul-v3`, on this computer only (not in git).

**Verified**
- Saaras counted every word right in each saved recording. This checks words, not pronunciation.
- Pratyush checked the 20 riskiest recordings by ear: 19 were right. Chalisa 12 (बहुत sounded like "bohaut") was redone and they chose the new take.
- Names ending in हा that Saaras wrote with ः (such as दर्पहा) sounded right by ear, so Saaras mishears them.
- Tests, lint and types pass, and recordings play in the local app.

**Open**
- The other 132 have not been checked by ear.
- Not pushed. The live site has the old voice.
- Bulbul has no Sanskrit, so it still reads in Hindi.

### Session 5 (built 25 Dec 2026): Phase 5

**Scope:** the names inside shlokas 1 to 10.

**Changes**
- 94 names with draft Hindi and English meanings in our own words (`lib/names.ts`).
- After a recitation, the app says which names were missed, even inside a joined word.

**Verified**
- The split and order match the numbered list on Hindi Wikipedia.
- Leaving out each of the 94 names is reported. सर्वः and शर्वः sound alike to the checker, so it may name the other one.
- No name was wrongly reported in 20 full Bulbul readings.

**Open**
- Pratyush read and approved all 94 names and meanings as drafted (25 Dec).
- `phase-4-ready` is a local snapshot of Phase 4 without this work. It has the old voice, so do not push it as it is.

### Session 4 (built 25 Dec 2026): Phase 4

**Scope:** Vishnu Sahasranamam first, all 108 shlokas of names.

**Changes**
- Text from Sanskrit Wikisource (CC BY-SA 4.0), credited in the app and README. The PDF Pratyush linked blocks automated downloads.
- An editor's note, "(or विरतो)", was found inside shloka 43 and removed. The app uses विरजो. A test now rejects such notes.
- Bulbul audio for all 108. The app opens on this text, and each text has its own progress count.
- Verses are picked from a grid of numbers that shows learnt and to-practise verses (`app/verse-picker.tsx`), not a dropdown.
- The checker accepts Sanskrit ending changes (दक्षः/दक्षो), ऋ as रि or रु, and Saaras writing वीरहा as वीरः.
- Joined words can no longer hide a short missed word such as यत् or च.

**Verified: recited by Pratyush on the local app (25 Dec), missing words on purpose in some**

| Shloka | Result |
|---|---|
| 1 | 5 of 6. भूतकृद्भूतभृद्भावो marked wrong; left out on purpose |
| 2 | 12 of 12 |
| 3 | 7 of 8. पुरुषोत्तमः marked missed |
| 4 | 9 of 9 |
| 5 | 7 of 8. विधाता marked missed |

They found that the grid did not tell a verse said correctly from one never tried. It now shows steps done, such as 1/3.

**Verified**
- Leaving out any one word of any shloka is noticed, tested on the text itself.
- 216 Bulbul readings checked by Saaras: 142 had every word right. The rules were tuned on these same readings.
- In the app, two recitations with a skipped name were caught. No shloka overflows a phone screen in any script.

**Open**
- For the recordings, see Session 6.
- Compare the text with the PDF Pratyush linked. Pratyush confirmed विरजो in shloka 43.
- Known limits: वीरः said for वीरहा, or महाकर्मा for महाक्रमो, counts as right.

### Session 3 (built 25 Dec 2026, pushed 26 Dec): Phase 3

**Scope:** learn the whole Hanuman Chalisa by heart.

**Changes**
- All 43 verses, with text from https://shlokam.org/shloka/hanuman-chalisa.htm (`lib/chalisa.json`), audio, meanings and word lists.
- Three steps per verse: read along, fill the gaps, from memory. Missed words come back until said right while hidden.
- Progress, script and language are saved on the device. A word marked wrongly can be tapped to count it as right.
- The checker accepts modern spellings Saaras uses for old Awadhi words (महाबीर/महावीर, तुम्हरे/तुम्हारे).
- 105B explanations were rewritten, and weak ones are hidden (empty in `lib/explanations.json`).

**Verified**
- 129 Bulbul readings checked by Saaras: 99 had every word right. The rest were misread by Bulbul or misheard by Saaras, so some
  correct recitations may still be marked wrong. That is why a word can be tapped.
- Tests, lint, build, and the learning steps in a phone-sized browser.

**Open**
- Pratyush read and approved the 42 new meanings (25 Dec).
- For the recordings, see Session 6.
- The new verses have not been recited by a person yet.

### Session 2 (25 Dec 2026): Phase 2

**Scope:** help people understand a verse, and read it without knowing Devanagari.

**Changes**
- Verses, results and "Saaras heard" can be read in Devanagari, Roman or Tamil letters.
- "What does it mean?" shows the meaning, hard words, and an explanation by Sarvam 105B, in Hindi or English.
- Letters are converted by fixed rules in `lib/script.ts`. Sarvam's transliteration API turned "उजागर" into "Ubah",
  garbled Gita 2.47, and does not support Hindi to Tamil.

**Verified:** tests, lint and build; script switching, a half recitation and both meaning languages in a phone-sized browser.

**Open**
- Claude wrote the meanings and word lists. Pratyush read them and confirmed they look right (25 Dec).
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
