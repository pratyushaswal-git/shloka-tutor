"use client";

import { useEffect, useState } from "react";
import { isChecked, type LanguageId, type Translations } from "@/lib/languages";
import type { Verse } from "@/lib/verses";

const loaded: Partial<Record<LanguageId, Translations>> = {};

/** Loads one language's meanings when it is first needed, since most people read only one. */
export function useTranslations(language: LanguageId) {
  const [, setCount] = useState(0);
  const [failed, setFailed] = useState<LanguageId | null>(null);

  useEffect(() => {
    if (isChecked(language) || loaded[language]) return;
    let left = false;
    fetch(`/meanings/${language}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((t: Translations) => {
        loaded[language] = t;
        if (!left) setCount((n) => n + 1);
      })
      .catch(() => !left && setFailed(language));
    return () => {
      left = true;
    };
  }, [language]);

  const translations = loaded[language];
  return { translations, waiting: !isChecked(language) && !translations && failed !== language };
}

type Text = { text: string; lang: LanguageId };

export function verseMeaning(verse: Verse, language: LanguageId, translations?: Translations): Text | undefined {
  if (!verse.meaning) return undefined;
  if (isChecked(language)) return { text: verse.meaning[language], lang: language };
  const text = translations?.verses[verse.id];
  return text ? { text, lang: language } : { text: verse.meaning.en, lang: "en" };
}

export function nameMeaning(verse: Verse, word: string, language: LanguageId, translations?: Translations): Text {
  const index = verse.names!.findIndex((n) => n.word === word);
  const name = verse.names![index];
  if (isChecked(language)) return { text: name[language], lang: language };
  const text = translations?.names[verse.id]?.[index];
  return text ? { text, lang: language } : { text: name.en, lang: "en" };
}
