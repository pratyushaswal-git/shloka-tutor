import type { Language } from "./verses.ts";

/** Languages the meanings can be read in. Hindi and English were checked by a person; Sarvam 105B translated the rest. */
export const languages = [
  { id: "hi", label: "हिन्दी", english: "Hindi" },
  { id: "en", label: "English", english: "English" },
  { id: "bn", label: "বাংলা", english: "Bengali" },
  { id: "gu", label: "ગુજરાતી", english: "Gujarati" },
  { id: "kn", label: "ಕನ್ನಡ", english: "Kannada" },
  { id: "ml", label: "മലയാളം", english: "Malayalam" },
  { id: "mr", label: "मराठी", english: "Marathi" },
  { id: "od", label: "ଓଡ଼ିଆ", english: "Odia" },
  { id: "pa", label: "ਪੰਜਾਬੀ", english: "Punjabi" },
  { id: "ta", label: "தமிழ்", english: "Tamil" },
  { id: "te", label: "తెలుగు", english: "Telugu" },
] as const;

export type LanguageId = (typeof languages)[number]["id"];
export type Translated = Exclude<LanguageId, Language>;

export const isChecked = (id: LanguageId): id is Language => id === "hi" || id === "en";
export const findLanguage = (id: unknown) => languages.find((l) => l.id === id);

/** What public/meanings/<language>.json holds. A text that failed our check is null, and English is shown instead. */
export type Translations = {
  verses: Record<string, string | null>;
  /** In the same order as the names of that shloka. */
  names: Record<string, (string | null)[]>;
};
