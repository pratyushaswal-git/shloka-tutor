// Sarvam 105B explains each verse simply, working only from the checked meaning in lib/verses.ts.
// Explanations are saved so a person can read them before they are published.
// Run `npm run explain` after adding a verse, or `npm run explain -- --force` to redo them all.
import { readFileSync, writeFileSync } from "node:fs";
import { sarvam } from "../lib/sarvam.ts";
import { verses, type Language, type Verse } from "../lib/verses.ts";

const FILE = "lib/explanations.json";
const force = process.argv.includes("--force");
const saved: Record<string, Partial<Record<Language, string>>> = JSON.parse(readFileSync(FILE, "utf8"));

const names = { hi: "simple everyday Hindi, in Devanagari", en: "simple English" };

async function explain(verse: Verse, language: Language) {
  const response = await sarvam().chat.completions({
    model: "sarvam-105b",
    temperature: 0.2,
    max_tokens: 4000,
    messages: [
      {
        role: "system",
        content:
          `You help beginners understand a verse they are learning by heart. Write in ${names[language]}. ` +
          "Use 2 to 4 short sentences. Explain the images and ideas in the verse in your own words, instead of repeating the meaning. " +
          "Use only the meaning and word list you are given. Add no stories, promises, benefits, history or facts from elsewhere. " +
          "Be respectful. Plain text only, with no heading.",
      },
      {
        role: "user",
        content: [
          `Verse:\n${verse.lines.join("\n")}`,
          `Meaning:\n${verse.meaning[language]}`,
          `Words:\n${verse.words.map((w) => `${w.word}: ${w[language]}`).join("\n")}`,
        ].join("\n\n"),
      },
    ],
  });
  const { finish_reason, message } = response.choices[0];
  const text = message.content?.trim() ?? "";
  const wrongScript = language === "hi" ? /[A-Za-z]/.test(text) : /^[\u0900-\u097F]/.test(text);
  if (finish_reason !== "stop" || text.length < 40 || text.length > 700 || /[*#]/.test(text) || wrongScript)
    throw new Error(`Unusable ${language} explanation for ${verse.id}: ${text}`);
  return text;
}

await Promise.all(
  verses.flatMap((verse) =>
    (["hi", "en"] as const).map(async (language) => {
      if (saved[verse.id]?.[language] && !force) return;
      const text = await explain(verse, language);
      (saved[verse.id] ??= {})[language] = text;
      console.log(`\n${verse.id} (${language})\n${text}`);
    }),
  ),
);
const ordered = Object.fromEntries(verses.map((v) => [v.id, { hi: saved[v.id].hi, en: saved[v.id].en }]));
writeFileSync(FILE, JSON.stringify(ordered, null, 2) + "\n");
