import prayers from "./prayers.json" with { type: "json" };
import { books, verses, withMeaning, type Book, type Verse } from "./verses.ts";

/** One titled part of a reading, such as the prayer before a text. */
export type Part = { title: string; original: string; verses: Verse[] };

/** A text as it is read each day, with the prayers that go before and after it. */
export type Reading = { book: Book; parts: Part[]; sources: NonNullable<Book["source"]>[] };

const sanskrit = (list: Omit<Verse, "listenIn" | "words">[]): Verse[] =>
  list.map((v) => ({ ...v, listenIn: "sa-IN", words: [] }));

const ramStuti = prayers["ram-stuti"].map((v) => withMeaning({ ...v, listenIn: "hi-IN" }));
const gayatri = prayers.gayatri.map((v) => withMeaning({ ...v, listenIn: "sa-IN" }));

const around: Partial<Record<Book["id"], { before: Part[]; after: Part[]; sources?: Reading["sources"] }>> = {
  chalisa: {
    before: [{ title: "Shri Ram Stuti", original: "श्री राम स्तुति", verses: ramStuti }],
    after: [],
    sources: [
      { name: "Ramcharitmanas on Hindi Wikisource", url: "https://hi.wikisource.org/wiki/पृष्ठ:रामचरितमानस.pdf/२९६", licence: "CC BY-SA 4.0" },
    ],
  },
  sahasranamam: {
    before: [
      { title: "Opening prayer", original: "मङ्गलाचरणम्", verses: sanskrit(prayers["vishnu-opening"]) },
      { title: "Dhyanam", original: "ध्यानम्", verses: sanskrit(prayers["vishnu-dhyanam"]) },
    ],
    after: [{ title: "Closing prayers", original: "समापनम्", verses: sanskrit(prayers["vishnu-closing"]) }],
  },
  aditya: { before: [{ title: "Gayatri mantra", original: "गायत्री मन्त्र", verses: gayatri }], after: [] },
};

export const readings: Reading[] = books.flatMap((book) => {
  const own = around[book.id];
  if (!own) return [];
  const main = { title: book.title, original: book.original, verses: book.verses };
  return [{ book, parts: [...own.before, main, ...own.after], sources: [...(book.source ? [book.source] : []), ...(own.sources ?? [])] }];
});

export const findReading = (id: unknown) => readings.find((r) => r.book.id === id);

/** Every verse in the app, with the prayers that are only read. */
export const everything = [...new Set([...verses, ...readings.flatMap((r) => r.parts.flatMap((p) => p.verses))])];
