import chalisa from "./chalisa.json" with { type: "json" };
import gita from "./gita.json" with { type: "json" };
import { meanings } from "./meanings.ts";
import { names, type Name } from "./names.ts";
import sahasranamam from "./sahasranamam.json" with { type: "json" };

export type Language = "hi" | "en";

export type Verse = {
  id: string;
  title: string;
  /** Language Saaras listens in. Bulbul has no Sanskrit, so it always reads in Hindi. */
  listenIn: "hi-IN" | "sa-IN";
  lines: string[];
  /** Written by us and checked by a person. Sarvam 105B may only explain what is here. */
  meaning?: Record<Language, string>;
  words: ({ word: string } & Record<Language, string>)[];
  /** The separate names in a shloka, where they have been written. */
  names?: Name[];
};

export type Book = {
  /** Also picks the colours, in globals.css. */
  id: "chalisa" | "sahasranamam" | "gita";
  title: string;
  /** The title in its own script, and one line on what the text is. */
  original: string;
  about: string;
  /** Short enough for three to fit side by side on a phone. */
  short: string;
  /** What one part is called when counting progress. */
  unit: string;
  source?: { name: string; url: string; licence: string };
  verses: Verse[];
};

function withMeaning(verse: Omit<Verse, "meaning" | "words">): Verse {
  const { hi, en, words } = meanings[verse.id];
  return { ...verse, meaning: { hi, en }, words: words.map(([word, hi, en]) => ({ word, hi, en })) };
}

export const books: Book[] = [
  {
    id: "chalisa",
    title: "Hanuman Chalisa",
    original: "हनुमान चालीसा",
    about: "Tulsidas’s hymn in praise of Hanuman",
    short: "Chalisa",
    unit: "verses",
    verses: chalisa.map((v) => withMeaning({ ...v, listenIn: "hi-IN" })),
  },
  {
    id: "sahasranamam",
    title: "Vishnu Sahasranamam",
    original: "विष्णु सहस्रनाम",
    about: "The thousand names of Vishnu, from the Mahabharata",
    short: "Sahasranamam",
    unit: "shlokas",
    source: {
      name: "Sanskrit Wikisource",
      url: "https://sa.wikisource.org/wiki/विष्णुसहस्रनामस्तोत्रम्‌",
      licence: "CC BY-SA 4.0",
    },
    verses: sahasranamam.map((v) => ({ ...v, listenIn: "sa-IN", words: [], names: names[v.id] })),
  },
  {
    id: "gita",
    title: "Bhagavad Gita",
    original: "भगवद्गीता",
    about: "Krishna’s teaching to Arjuna",
    short: "Gita",
    unit: "shlokas",
    source: {
      name: "Sanskrit Wikisource",
      url: "https://sa.wikisource.org/wiki/भगवद्गीता",
      licence: "CC BY-SA 4.0",
    },
    verses: gita.map((v) => withMeaning({ ...v, listenIn: "sa-IN" })),
  },
];

export const verses = books.flatMap((b) => b.verses);

export const bookOf = (id: string) => books.find((b) => b.verses.some((v) => v.id === id))!;

export const findVerse = (id: unknown) => verses.find((v) => v.id === id);
