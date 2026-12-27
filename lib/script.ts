import { toIndic, type Indic } from "./indic.ts";

export type Script = "devanagari" | "roman" | "tamil" | Indic;

/** The code for each script, so browsers and screen readers know what they are showing. */
export const scriptCodes: Record<Script, string> = {
  devanagari: "Deva", roman: "Latn", bengali: "Beng", gujarati: "Gujr", gurmukhi: "Guru",
  kannada: "Knda", malayalam: "Mlym", odia: "Orya", tamil: "Taml", telugu: "Telu",
};

export const scripts: { id: Script; label: string }[] = [
  { id: "devanagari", label: "देवनागरी" },
  { id: "roman", label: "Roman" },
  { id: "bengali", label: "বাংলা" },
  { id: "gujarati", label: "ગુજરાતી" },
  { id: "gurmukhi", label: "ਗੁਰਮੁਖੀ" },
  { id: "kannada", label: "ಕನ್ನಡ" },
  { id: "malayalam", label: "മലയാളം" },
  { id: "odia", label: "ଓଡ଼ିଆ" },
  { id: "tamil", label: "தமிழ்" },
  { id: "telugu", label: "తెలుగు" },
];

// Letter rules, not a model: transliteration by API changed words (उजागर became "Ubah").
// Each consonant is [Roman, Tamil, Tamil sound mark]. Tamil has one letter for
// क ख ग घ, so prayer books add ² ³ ⁴ to tell them apart.
const consonants: Record<string, [string, string, string?]> = {
  क: ["k", "க"], ख: ["kh", "க", "²"], ग: ["g", "க", "³"], घ: ["gh", "க", "⁴"], ङ: ["n", "ங"],
  च: ["ch", "ச"], छ: ["chh", "ச", "²"], ज: ["j", "ஜ"], झ: ["jh", "ஜ", "²"], ञ: ["n", "ஞ"],
  ट: ["t", "ட"], ठ: ["th", "ட", "²"], ड: ["d", "ட", "³"], ढ: ["dh", "ட", "⁴"], ण: ["n", "ண"],
  त: ["t", "த"], थ: ["th", "த", "²"], द: ["d", "த", "³"], ध: ["dh", "த", "⁴"], न: ["n", "ன"],
  प: ["p", "ப"], फ: ["ph", "ப", "²"], ब: ["b", "ப", "³"], भ: ["bh", "ப", "⁴"], म: ["m", "ம"],
  य: ["y", "ய"], र: ["r", "ர"], ल: ["l", "ல"], ळ: ["l", "ள"], व: ["v", "வ"],
  श: ["sh", "ஶ"], ष: ["sh", "ஷ"], स: ["s", "ஸ"], ह: ["h", "ஹ"],
};
// [Roman, Tamil letter, Tamil sign, Tamil letter after the sign]
const vowels: Record<string, [string, string, string, string?]> = {
  अ: ["a", "அ", ""], आ: ["aa", "ஆ", "ா"], इ: ["i", "இ", "ி"], ई: ["ee", "ஈ", "ீ"],
  उ: ["u", "உ", "ு"], ऊ: ["oo", "ஊ", "ூ"], ऋ: ["ri", "ரு", "்", "ரு"], ऌ: ["li", "லு", "்", "லு"], ए: ["e", "ஏ", "ே"],
  ऐ: ["ai", "ஐ", "ை"], ओ: ["o", "ஓ", "ோ"], औ: ["au", "ஔ", "ௌ"],
};
const signs: Record<string, string> = {
  "ा": "आ", "ि": "इ", "ी": "ई", "ु": "उ", "ू": "ऊ", "ृ": "ऋ", "ॢ": "ऌ", "े": "ए", "ै": "ऐ", "ो": "ओ", "ौ": "औ",
};
const VIRAMA = "्";

/** ं takes the sound of the consonant after it. */
function nasal(next: string | undefined): [string, string] {
  if (!next) return ["n", "ம்"];
  if ("कखगघ".includes(next)) return ["n", "ங்"];
  if ("चछजझ".includes(next)) return ["n", "ஞ்"];
  if ("टठडढ".includes(next)) return ["n", "ண்"];
  if ("तथदध".includes(next)) return ["n", "ந்"];
  return "पफबभम".includes(next) ? ["m", "ம்"] : ["n", "ம்"];
}

function convertWord(word: string, script: "roman" | "tamil", sanskrit: boolean): string {
  const chars = [...word.normalize("NFC").replace(/़/g, "")];
  const roman = script === "roman";
  let out = "";
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const next = chars[i + 1];
    if (consonants[c]) {
      const [latin, tamil, mark = ""] = consonants[c];
      // Tamil writes न as ந at the start of a word and before त थ द ध.
      const letter = c === "न" && (i === 0 || (next === VIRAMA && "तथदध".includes(chars[i + 2] ?? " "))) ? "ந" : tamil;
      if (c === "ज" && next === VIRAMA && chars[i + 2] === "ञ" && roman) {
        out += "gy"; // ज्ञ is said "gya" in Hindi
        i += 2;
        if (signs[chars[i + 1]]) out += vowels[signs[chars[++i]]][0];
        else if (chars[i + 1] === VIRAMA) i++;
        else out += "a";
      } else if (next === VIRAMA) {
        out += roman ? latin : letter + "்" + mark;
        i++;
      } else if (signs[next]) {
        const [latinVowel, , sign, after = ""] = vowels[signs[next]];
        out += roman ? latin + latinVowel : letter + sign + mark + after;
        i++;
      } else {
        // Hindi drops the "a" at the end of a word (सागर is "saagar"); Sanskrit keeps it.
        const silent = !sanskrit && i === chars.length - 1 && i > 0;
        out += roman ? latin + (silent ? "" : "a") : letter + (silent ? "்" : "") + mark;
      }
    } else if (vowels[c]) out += vowels[c][roman ? 0 : 1];
    else if (c === "ं") out += nasal(next)[roman ? 0 : 1];
    else if (c === "ँ") out += roman ? "n" : "ன்";
    else if (c === "ः") out += roman ? "h" : "ஃ";
    else if (c === "ऽ") out += "’";
    else if (c === "ॐ") out += roman ? "om" : "ஓம்";
    else out += c;
  }
  return out;
}

/** Write Devanagari text in the reader's script, keeping the words in the same order. */
export function toScript(text: string, script: Script, sanskrit: boolean): string {
  if (script === "devanagari") return text;
  return text
    .split(/([^\u0900-\u0963\u0970-\u097F]+)/)
    .map((part) => (/[\u0900-\u097F]/.test(part) ? (script === "roman" || script === "tamil" ? convertWord(part, script, sanskrit) : toIndic(part, script)) : part))
    .join("");
}
