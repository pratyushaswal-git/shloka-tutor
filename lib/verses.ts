export type Language = "hi" | "en";

export type Verse = {
  id: string;
  title: string;
  /** Language Saaras listens in. Bulbul has no Sanskrit, so it always reads in Hindi. */
  listenIn: "hi-IN" | "sa-IN";
  lines: string[];
  /** Meaning written and checked by a person. Sarvam 105B may only explain what is here. */
  meaning: Record<Language, string>;
  /** Hard words, with their meanings. */
  words: { word: string; hi: string; en: string }[];
};

export const verses: Verse[] = [
  {
    id: "hanuman-chalisa-1",
    title: "Hanuman Chalisa, chaupai 1",
    listenIn: "hi-IN",
    lines: ["जय हनुमान ज्ञान गुन सागर", "जय कपीस तिहुँ लोक उजागर"],
    meaning: {
      hi: "ज्ञान और गुणों के सागर हनुमान जी की जय हो। वानरों के स्वामी की जय हो, जिनका यश तीनों लोकों में फैला है।",
      en: "Victory to Hanuman, ocean of wisdom and virtue. Victory to the lord of the monkeys, whose glory is known in all three worlds.",
    },
    words: [
      { word: "गुन", hi: "अच्छे गुण", en: "virtues" },
      { word: "सागर", hi: "समुद्र", en: "ocean" },
      { word: "कपीस", hi: "वानरों के स्वामी", en: "lord of the monkeys" },
      { word: "तिहुँ लोक", hi: "तीनों लोक", en: "the three worlds" },
      { word: "उजागर", hi: "प्रसिद्ध, प्रकाशित", en: "renowned, shining" },
    ],
  },
  {
    id: "gita-2-47",
    title: "Bhagavad Gita 2.47",
    listenIn: "sa-IN",
    lines: [
      "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
      "मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि",
    ],
    meaning: {
      hi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फल में कभी नहीं। फल पाने के लिए कर्म मत करो, और कर्म न करने में भी तुम्हारा लगाव न हो।",
      en: "You have a right only to do your duty, never to its results. Do not act for the sake of results, and do not become attached to doing nothing.",
    },
    words: [
      { word: "कर्मणि", hi: "कर्म करने में", en: "in action" },
      { word: "अधिकारः", hi: "अधिकार", en: "right" },
      { word: "फलेषु", hi: "फलों में", en: "in the results" },
      { word: "कदाचन", hi: "कभी भी", en: "ever" },
      { word: "सङ्गः", hi: "लगाव", en: "attachment" },
      { word: "अकर्मणि", hi: "कर्म न करने में", en: "in not acting" },
    ],
  },
];

export const findVerse = (id: unknown) => verses.find((v) => v.id === id);
