// Sarvam 105B explains each verse simply, working only from the checked meaning in lib/verses.ts.
// Explanations are saved so they can be read before they are published. Set a bad one to "" to hide it.
// Run `npm run explain` after adding a verse, or `npm run explain -- --force` to redo them all.
import { readFileSync, writeFileSync } from "node:fs";
import { sarvam } from "../lib/sarvam.ts";
import { inParallel } from "./in-parallel.ts";
import { verses, type Language, type Verse } from "../lib/verses.ts";

const FILE = "lib/explanations.json";
const force = process.argv.includes("--force");
// Redo only some verses: npm run explain -- --only=hanuman-chalisa-2,gita-2-47
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const saved: Record<string, Partial<Record<Language, string>>> = JSON.parse(readFileSync(FILE, "utf8"));

const instructions = {
  en:
    "You help beginners understand a verse of praise they are learning by heart. Write 2 short, natural sentences in simple English. " +
    "Say plainly what the verse tells us, and if it has a clear comparison, say what it shows. " +
    "Keep who does what exactly as in the meaning. Use only the meaning and word list given. " +
    "Add no stories, promises, opinions, history or facts from elsewhere. Never comment on the text itself, such as \"the verse\", \"the meaning\", \"the picture\" or \"the comparison\". Be respectful. Plain text only.",
  hi:
    "आप उन लोगों की मदद करते हैं जो एक स्तुति याद कर रहे हैं। सरल, शुद्ध और स्वाभाविक आधुनिक हिंदी में 2 छोटे वाक्य लिखिए। " +
    "सीधे बताइए कि बात क्या है, और यदि कोई साफ़ उपमा हो तो बताइए कि वह क्या दिखाती है। व्याकरण सही रखिए। " +
    "अवधी या पुराने शब्दों का प्रयोग मत कीजिए, उनके आधुनिक अर्थ लिखिए। किसने क्या किया, यह अर्थ के अनुसार ही रखिए। " +
    "केवल दिए गए अर्थ और शब्दों का उपयोग कीजिए। कोई कहानी, वादा, राय, इतिहास या बाहरी बात मत जोड़िए। पाठ पर टिप्पणी मत कीजिए, जैसे \"इस चित्र में\" या \"इस अर्थ में\"। " +
    "देवताओं के लिए आदरसूचक भाषा रखिए। केवल सादा पाठ लिखिए।",
};

const question = (meaning: string, words: string[][]) =>
  `Meaning:\n${meaning}\n\nWords:\n${words.map((w) => w.join(": ")).join("\n")}`;

// One made-up verse, so the model sees the length and tone we want.
const examples: Record<Language, ["user" | "assistant", string][]> = {
  en: [
    ["user", question("You are a lamp of kindness. Those who come near you lose their fear.", [["दीप", "lamp"], ["भय", "fear"]])],
    ["assistant", "Kindness is compared to a lamp here: just as a lamp gives light to everyone around it, your kindness reaches all who come near. In that light, their fear goes away."],
  ],
  hi: [
    ["user", question("आप दया के दीपक हैं। जो आपके पास आता है, उसका भय मिट जाता है।", [["दीप", "दीपक"], ["भय", "डर"]])],
    ["assistant", "यहाँ दया की तुलना दीपक से की गई है: जैसे दीपक अपने आसपास सबको उजाला देता है, वैसे ही आपकी दया पास आने वाले हर व्यक्ति तक पहुँचती है। उस उजाले में उनका डर मिट जाता है।"],
  ],
};

async function explain(verse: Verse, language: Language) {
  const response = await sarvam().chat.completions({
    model: "sarvam-105b",
    temperature: 0.2,
    max_tokens: 8000,
    messages: [
      { role: "system", content: instructions[language] },
      ...examples[language].map(([role, content]) => ({ role, content })),
      { role: "user", content: question(verse.meaning![language], verse.words.map((w) => [w.word, w[language]])) },
    ],
  });
  const { finish_reason, message } = response.choices[0];
  const text = message.content?.trim() ?? "";
  const wrongScript = language === "hi" ? /[A-Za-z]/.test(text) : /^[\u0900-\u097F]/.test(text);
  if (finish_reason !== "stop" || text.length < 40 || text.length > 700 || /[*#]/.test(text) || wrongScript)
    throw new Error(`Unusable ${language} explanation for ${verse.id}: ${text}`);
  return text;
}

const explained = verses.filter((v) => v.meaning);
const jobs = explained.flatMap((verse) => (["hi", "en"] as const).map((language) => ({ verse, language })));

function save() {
  const ordered = Object.fromEntries(explained.map((v) => [v.id, { hi: saved[v.id]?.hi, en: saved[v.id]?.en }]));
  writeFileSync(FILE, JSON.stringify(ordered, null, 2) + "\n");
}

await inParallel(jobs, 8, async ({ verse, language }) => {
  if (only ? !only.includes(verse.id) : saved[verse.id]?.[language] !== undefined && !force) return;
  const text = await explain(verse, language).catch(() => explain(verse, language));
  (saved[verse.id] ??= {})[language] = text;
  save();
});
save();
