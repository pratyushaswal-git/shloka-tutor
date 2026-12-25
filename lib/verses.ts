import chalisa from "./chalisa.json" with { type: "json" };
import { meanings } from "./meanings.ts";

export type Language = "hi" | "en";

export type Verse = {
  id: string;
  title: string;
  /** Language Saaras listens in. Bulbul has no Sanskrit, so it always reads in Hindi. */
  listenIn: "hi-IN" | "sa-IN";
  lines: string[];
  /** Checked by a person. Sarvam 105B may only explain what is here. */
  meaning: Record<Language, string>;
  words: ({ word: string } & Record<Language, string>)[];
};

export type Book = {
  title: string;
  /** What one part is called when counting progress. */
  unit: string;
  verses: Verse[];
};

function withMeaning(verse: Omit<Verse, "meaning" | "words">): Verse {
  const { hi, en, words } = meanings[verse.id];
  return { ...verse, meaning: { hi, en }, words: words.map(([word, hi, en]) => ({ word, hi, en })) };
}

export const books: Book[] = [
  {
    title: "Hanuman Chalisa",
    unit: "verses",
    verses: chalisa.map((v) => withMeaning({ ...v, listenIn: "hi-IN" })),
  },
  {
    title: "Bhagavad Gita",
    unit: "verses",
    verses: [
      withMeaning({
        id: "gita-2-47",
        title: "Gita 2.47",
        listenIn: "sa-IN",
        lines: ["कर्मण्येवाधिकारस्ते मा फलेषु कदाचन", "मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि"],
      }),
    ],
  },
];

export const verses = books.flatMap((b) => b.verses);

export const bookOf = (id: string) => books.find((b) => b.verses.some((v) => v.id === id))!;

export const findVerse = (id: unknown) => verses.find((v) => v.id === id);
