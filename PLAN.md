# Build plan

**Goal:** help someone learn the Vishnu Sahasranamam and the Hanuman Chalisa by heart, using their voice.
**Order in the app:** Hanuman Chalisa, Vishnu Sahasranamam, Aditya Hridayam, Bhagavad Gita.
**Rule:** finish, check and push one phase before starting the next.

## Phase 0: Foundation (25 Dec) ✅
- [x] Bulbul reads a verse aloud
- [x] Saaras transcribes a recitation
- [x] Missed, wrong and extra words are shown

## Phase 1: Works for a real person, online (25 Dec) ✅
- [x] Both verses checked against published texts
- [x] Tested with real recitations, spoken and sung
- [x] Problems found in testing fixed, with a test for each fix
- [x] Bulbul audio generated once by a script and saved, so listening is instant and costs nothing per play
- [x] Limits on the recitation check, to protect API credits
- [x] Live link: https://shloka-tutor.vercel.app/

**Done when:** a correct recitation on a phone, using the live link, is marked correct, and a skipped word is caught.

## Phase 2: Understand the verse (26 Dec)
- [x] Sarvam 105B explains each verse simply, in Hindi or English, working from a written meaning
- [x] Meanings and word lists checked by a person
- [x] Verses shown in Devanagari, Roman or Tamil script
- [ ] Tamil script checked by a Tamil reader
- [x] Explanations labelled as AI-written

**Done when:** someone who cannot read Devanagari can follow a verse and say what it means.

## Phase 3: Learn it by heart (27 Dec)
- [x] Full Hanuman Chalisa text in `lib/chalisa.json`, from https://shlokam.org/shloka/hanuman-chalisa.htm
- [x] Audio and meanings for all 43 verses, and explanations where they are good enough
- [x] The 42 new meanings checked by a person
- [ ] The new recordings checked by ear
- [x] All 43 verses in the app
- [x] Learning steps: read along, then some words hidden, then all hidden
- [x] Words you miss come back for practice
- [x] Progress saved on the device, with no sign-up

**Done when:** you can leave, come back, and carry on with the verses you find hard.

## Phase 4: Vishnu Sahasranamam (26 Dec)
- [x] All 108 shlokas of names, from Sanskrit Wikisource (CC BY-SA 4.0), credited in the app and README
- [ ] Text compared with the PDF or book Pratyush uses, and differences decided by him
- [x] Audio for every shloka, checked by Saaras
- [ ] The recordings checked by ear (the 20 riskiest of all 152 are done)
- [x] Checker tuned for its long joined Sanskrit words
- [x] Recited by a real person (shlokas 1 to 5)

**Done when:** a person recites shlokas 1 to 5 on the live link, and a skipped name is caught.

## Phase 5: Know the names (27 Dec)
- [x] Shlokas 1 to 10 split into their separate names, each with a short meaning in Hindi and English
- [x] Those meanings checked by a person
- [x] Results say which names were missed

**Done when:** a learner can see each name in a shloka and what it means.

## Added: Bhagavad Gita (25 Dec)
- [x] 11 more well-known shlokas, 12 in all, with audio checked by Saaras (kept back until the next line is done)
- [ ] Their meanings checked by a person

## Added: ten languages and questions (26 Dec)
- [x] Verses in ten scripts, by fixed rules
- [x] Meanings and names in nine more languages, by Sarvam 105B, labelled as not checked by a person
- [ ] Each language checked by someone who reads it
- [x] Ask about a verse by voice, answered only from its checked meaning
- [ ] Questions asked by real people on real phones

## Added: reading mode and the Aditya Hridayam (built 26 Dec)
- [x] A whole text on one page, with the prayers before and after it
- [x] Tap a word to hear it and see its meaning; one tap to learn that verse
- [x] The Aditya Hridayam, 31 shlokas, in both modes
- [x] The new texts and meanings checked by a person
- [x] Play a whole text, with each word lit up as it is said
- [ ] The word sounds checked by ear
- [ ] A real daily paath done on a phone

## Phase 6: Polish (28 Dec)
- [x] Visual design, phone first (built 25 Dec, not yet tried on a real phone)
- [x] Tested with added noise: fan, people talking, bells
- [ ] Tested in a real noisy room
- [x] Clear messages for no microphone, silence and a lost connection
- [ ] Tried by 3 to 5 people, and their biggest problems fixed

**Done when:** a new user finishes one verse without help.

## Phase 7: Submit (29 Dec)
- [ ] No new features; fixes only
- [x] README with setup steps, screenshots and live link
- [x] App icon, and a picture when the link is shared
- [x] README pictures show the finished design
- [ ] Demo video
- [ ] Final submission sent well before midnight IST

## Releases
Development goes on locally. Each release is tested, pushed, checked on the live site, and noted in `CHANGELOG.md`.
- [x] 26 Dec, evening: ten languages, and questions by voice
- [ ] 27 Dec, evening: reading mode with the Chalisa and the Sahasranamam
- [ ] 28 Dec, morning: the Aditya Hridayam
- [ ] 28 Dec, evening: playing a whole text with words lit up, and fixes from real phones
- [ ] In the same release: 11 more Gita shlokas (approved 26 Dec), a left panel for reading on laptops, our own dropdowns, and slides for first-time visitors
- [ ] 29 Dec: final touches only (demo video link, last check), then the final submission

## If time runs short
Cut in this order: names and meanings beyond shloka 5, then shlokas beyond the first 25.
Never cut: real-voice testing, the live link, the demo video.

## Not in this version
The Sahasranamam's full opening and nyasa; meanings for all 1,000 names;
accounts, Panditji routines, birth charts, pronunciation scores, reminders.
