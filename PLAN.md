# Build plan

**Goal:** help someone learn the Vishnu Sahasranamam and the Hanuman Chalisa by heart, using their voice.
**Priority from 25 Dec:** the Vishnu Sahasranamam is the main text. The Chalisa stays as the second.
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
- [ ] All 108 shlokas of names, from Sanskrit Wikisource (CC BY-SA 4.0), credited in the app and README
- [ ] Text compared with the PDF or book Pratyush uses, and differences decided by him
- [ ] Audio for every shloka, checked by Saaras and then by ear
- [ ] Checker tuned for its long joined Sanskrit words
- [ ] It opens first in the app
- [ ] Recited by a real person

**Done when:** a person recites shlokas 1 to 5 on the live link, and a skipped name is caught.

## Phase 5: Know the names (27 Dec)
- [ ] Shlokas 1 to 10 split into their separate names, each with a short meaning in Hindi and English
- [ ] Those meanings checked by a person
- [ ] Results say which names were missed

**Done when:** a learner can see each name in a shloka and what it means.

## Phase 6: Polish (28 Dec)
- [ ] Visual design, phone first
- [ ] Tested with real background noise
- [ ] Clear messages for no microphone, silence and a lost connection
- [ ] Tried by 3 to 5 people, and their biggest problems fixed

**Done when:** a new user finishes one verse without help.

## Phase 7: Submit (29 Dec)
- [ ] No new features; fixes only
- [ ] README with setup steps, screenshots and live link
- [ ] Demo video
- [ ] Final submission sent well before midnight IST

## If time runs short
Cut in this order: names and meanings beyond shloka 5, then shlokas beyond the first 25.
Never cut: real-voice testing, the live link, the demo video.

## Not in this version
The Sahasranamam's opening prayers, nyasa and closing verses; meanings for all 1,000 names;
accounts, Panditji routines, birth charts, pronunciation scores, reminders.
