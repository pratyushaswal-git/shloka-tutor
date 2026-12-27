// Sarvam 105B puts the checked Hindi and English meanings into other Indian languages, saved in public/meanings.
// Nobody here reads all of these languages, so 105B also reviews each one afresh, and a rejected one is redone with the
// reason. If it is still rejected, null is saved and the app shows English.
// Sarvam Translate was tried first: it often made Hanuman and Vishnu "she", and misspelled Sanskrit words.
// Run `npm run translate` after adding a verse. It only does what is missing. To redo one verse, delete it from the file.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { findLanguage, isChecked, languages, type Translated, type Translations } from "../lib/languages.ts";
import { sarvam } from "../lib/sarvam.ts";
import { everything as verses } from "../lib/readings.ts";
import type { Verse } from "../lib/verses.ts";
import { inParallel } from "./in-parallel.ts";

const TRIES = 3;
const PER_CALL = 4;
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
type Meaning = { hi: string; en: string };

const letters: Record<Translated, RegExp> = {
  bn: /^[\p{Script=Bengali}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  gu: /^[\p{Script=Gujarati}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  kn: /^[\p{Script=Kannada}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  ml: /^[\p{Script=Malayalam}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  mr: /^[\p{Script=Devanagari}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  od: /^[\p{Script=Oriya}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  pa: /^[\p{Script=Gurmukhi}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  ta: /^[\p{Script=Tamil}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
  te: /^[\p{Script=Telugu}\p{P}\p{M}\s\u0964\u0965\u200c\u200d]+$/u,
};

// The account allows 60 chat requests a minute.
let next = 0;
async function ask(system: string, user: string) {
  const wait = Math.max(0, next - Date.now());
  next = Date.now() + wait + 1100;
  await new Promise((resolve) => setTimeout(resolve, wait));
  const response = await sarvam().chat.completions(
    {
      model: "sarvam-105b",
      temperature: 0.2,
      max_tokens: 16_000,
      messages: [{ role: "system", content: system }, { role: "user", content: user }],
    },
    { timeoutInSeconds: 240 },
  );
  return response.choices[0].message.content ?? "";
}

/** Every Indian script has its digits in a row starting at …66 or …E6, so this reads "৩" as 3. */
const digit = (d: string) => (/[0-9]/.test(d) ? d : String((d.codePointAt(0)! & 0xf) - 6));

/** Numbered lines as a map from number to text. */
const numbered = (text: string) =>
  new Map(
    [...text.matchAll(/^\s*(\p{Nd}+)[.):]?\s*(.+)$/gmu)].map(([, n, rest]) => [Number([...n].map(digit).join("")), rest.trim()]),
  );

const translator = (name: string) =>
  `You translate short meanings of Hindu verses into ${name}. Each numbered item gives the meaning in Hindi and in English. ` +
  `Write each one in simple, natural, correct ${name}, as a careful human translator would.\n` +
  "- Keep the meaning exactly: leave nothing out, add nothing, and keep who does what.\n" +
  "- Hanuman, Ram, Krishna and Vishnu are male. Use masculine forms, and the respectful way of saying \"you\" or \"he\" that " +
  `${name} uses for God or an elder. When Ram speaks to Hanuman, use the form for a dear younger brother.\n` +
  `- Write Sanskrit words and names as ${name} readers normally spell them, using the Hindi spelling as the guide.\n` +
  "- If the Hindi is a phrase and not a full sentence, write a phrase.\n" +
  `Reply only with the numbered items, one per line, in ${name} letters.`;

const reviewer = (name: string) =>
  `You are a strict ${name} editor. Each numbered item gives the meaning of a verse in Hindi and English, and a ${name} translation. ` +
  "Reject a translation if it leaves out, adds or changes something, swaps who does what (such as the one who offers and the one " +
  "offered to), uses a feminine form for Hanuman, Ram, Krishna or Vishnu, is disrespectful, uses a wrong or misspelled word, or has " +
  "bad grammar. Different but correct wording is fine.\n" +
  "Reply only with one line per item: the number, then OK, or BAD and a short reason in English.";

const both = (m: Meaning, i: number) => `${i + 1}. Hindi: ${m.hi}\n   English: ${m.en}`;

async function translateAll(meanings: Meaning[], to: Translated, label: string): Promise<(string | null)[]> {
  const name = findLanguage(to)!.english;
  const done: (string | null)[] = meanings.map(() => null);
  const problems: string[] = meanings.map(() => "");
  for (let i = 0; i < TRIES; i++) {
    const todo = meanings.map((_, n) => n).filter((n) => done[n] === null);
    if (todo.length === 0) break;
    const request = todo.map((n, k) => both(meanings[n], k) + (problems[n] && `\n   An earlier try was rejected: ${problems[n]}`));
    const drafts = numbered(await ask(translator(name), request.join("\n")));
    const texts = todo.map((_, k) => drafts.get(k + 1)?.replace(/^\*+|\*+$/g, "").trim() ?? "");
    const review = numbered(
      await ask(reviewer(name), todo.map((n, k) => `${both(meanings[n], k)}\n   ${name}: ${texts[k]}`).join("\n")),
    );
    todo.forEach((n, k) => {
      const verdict = review.get(k + 1) ?? "BAD no review";
      if (/^OK\b/.test(verdict) && letters[to].test(texts[k])) done[n] = texts[k];
      else {
        problems[n] = `"${texts[k]}" ${verdict}`;
        console.log(`${to} ${label} try ${i + 1}: ${meanings[n].en} | ${problems[n]}`);
      }
    });
  }
  done.forEach((d, n) => d === null && console.log("LEFT IN ENGLISH", to, label, meanings[n].en));
  return done;
}

mkdirSync("public/meanings", { recursive: true });
const work: (() => Promise<void>)[] = [];
for (const { id } of languages) {
  if (isChecked(id) || (only && !only.includes(id))) continue;
  const path = `public/meanings/${id}.json`;
  const saved: Translations = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : { verses: {}, names: {} };
  const inOrder = <T,>(part: Record<string, T>) =>
    Object.fromEntries(verses.flatMap((v) => (part[v.id] === undefined ? [] : [[v.id, part[v.id]]])));
  const write = () =>
    writeFileSync(path, JSON.stringify({ verses: inOrder(saved.verses), names: inOrder(saved.names) }, null, 1) + "\n");

  const missing = verses.filter((v) => v.meaning && saved.verses[v.id] === undefined);
  for (let i = 0; i < missing.length; i += PER_CALL) {
    const group: Verse[] = missing.slice(i, i + PER_CALL);
    work.push(async () => {
      const texts = await translateAll(group.map((v) => v.meaning!), id, group[0].id);
      group.forEach((v, n) => (saved.verses[v.id] = texts[n]));
      write();
    });
  }
  for (const verse of verses.filter((v) => v.names && saved.names[v.id] === undefined))
    work.push(async () => {
      const texts = await translateAll(verse.names!, id, verse.id);
      // These are phrases in a list, so a full stop at the end looks odd.
      saved.names[verse.id] = texts.map((t) => t && t.replace(/[.।]$/, "").trim());
      write();
    });
}
await inParallel(work, 30, (job) => job());
