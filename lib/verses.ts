export type Verse = {
  id: string;
  title: string;
  /** Language Saaras listens in. Bulbul has no Sanskrit, so it always reads in Hindi. */
  listenIn: "hi-IN" | "sa-IN";
  lines: string[];
};

export const verses: Verse[] = [
  {
    id: "hanuman-chalisa-1",
    title: "Hanuman Chalisa, chaupai 1",
    listenIn: "hi-IN",
    lines: ["जय हनुमान ज्ञान गुन सागर", "जय कपीस तिहुँ लोक उजागर"],
  },
  {
    id: "gita-2-47",
    title: "Bhagavad Gita 2.47",
    listenIn: "sa-IN",
    lines: [
      "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
      "मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि",
    ],
  },
];

export const findVerse = (id: unknown) => verses.find((v) => v.id === id);
