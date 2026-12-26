// Unicode lays these scripts out like Devanagari, so most letters move by a fixed distance.
const starts = { bengali: 0x0980, gurmukhi: 0x0a00, gujarati: 0x0a80, odia: 0x0b00, telugu: 0x0c00, kannada: 0x0c80, malayalam: 0x0d00 };
export type Indic = keyof typeof starts;

const VIRAMA = "्";
/** Letters a script does not have, or that it writes with another letter in Sanskrit. */
const instead: Record<Indic, Record<string, string>> = {
  bengali: { व: "ব", ळ: "ল", ॐ: "ওঁ" },
  gurmukhi: { ष: "ਸ਼", श: "ਸ਼", ळ: "ਲ਼", ऋ: "ਰਿ", "ृ": "੍ਰਿ", "ॢ": "੍ਲਿ", ऽ: "’", ॐ: "ਓਮ" },
  gujarati: {},
  odia: { व: "ବ", ॐ: "ଓଁ" },
  telugu: { ॐ: "ఓం" },
  kannada: { "ँ": "ಂ", ॐ: "ಓಂ" },
  malayalam: { "ँ": "ം", ॐ: "ഓം" },
};
/** Bengali and Odia write य with another letter inside a word: নারায়ণ. */
const innerYa: Partial<Record<Indic, string>> = { bengali: "য়", odia: "ୟ" };

export function toIndic(text: string, script: Indic): string {
  const chars = [...text.normalize("NFC").replace(/़/g, "")];
  return chars
    .map((c, i) => {
      const before = chars[i - 1];
      const next = chars[i + 1];
      if (c === "य" && innerYa[script] && before && before !== VIRAMA) return innerYa[script];
      // Punjabi writes the nasal sound as a tippi after a short vowel.
      if (script === "gurmukhi" && (c === "ं" || c === "ँ") && before && !/[ािेैोौीआईएऐओऔ]/.test(before.replace("ि", ""))) return "ੰ";
      // Malayalam has its own letters for a bare र before a consonant, and a bare न at the end.
      if (script === "malayalam" && next === VIRAMA) {
        if (c === "र" && chars[i + 2] && chars[i + 2] !== "य") return "ർ";
        if (c === "न" && !chars[i + 2]) return "ൻ";
      }
      if (script === "malayalam" && c === VIRAMA)
        if ((before === "र" && next && next !== "य") || (before === "न" && !next)) return "";
      return instead[script][c] ?? String.fromCodePoint(c.codePointAt(0)! - 0x0900 + starts[script]);
    })
    .join("");
}
