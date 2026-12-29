"use client";

import explanations from "@/lib/explanations.json";
import { findLanguage, isChecked } from "@/lib/languages";
import type { Language, Verse } from "@/lib/verses";
import { useSaved } from "./saved";
import { nameMeaning, useTranslations, verseMeaning } from "./translations";

export function Meaning(props: {
  verse: Verse;
  write: (text: string) => string;
}) {
  const { verse, write } = props;
  const { names, words } = verse;
  const { language } = useSaved();
  const saved: Record<string, Partial<Record<Language, string>>> = explanations;
  const { translations, waiting } = useTranslations(language);
  const checked = isChecked(language);
  // Single words lose their sense when translated alone, so word lists and explanations stay in Hindi and English.
  const explanation = checked ? saved[verse.id]?.[language] : undefined;
  const meaning = verseMeaning(verse, language, translations);
  const list = names
    ? names.map((n) => ({ word: n.word, ...nameMeaning(verse, n.word, language, translations) }))
    : words.map((w) => ({ word: w.word, text: checked ? w[language] : w.en, lang: checked ? language : ("en" as const) }));
  const shown = [...(meaning ? [meaning] : []), ...(names ? list : [])];
  const translated = shown.some((t) => !isChecked(t.lang));
  const inEnglish = !checked && shown.some((t) => t.lang === "en");
  const htmlLang = (id: string) => (id === "od" ? "or" : id);

  return (
    <details className="group rounded-3xl bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between rounded-3xl px-5 text-lg font-medium transition-colors hover:bg-deep/5 [&::-webkit-details-marker]:hidden">{names ? `The ${names.length} names in this shloka` : "What does it mean?"}<span aria-hidden className="text-2xl text-deep transition-transform duration-200 group-open:rotate-45">+</span></summary>
      <div className="space-y-5 px-5 pb-6">
        {waiting ? <p className="text-ink/80">Loading {findLanguage(language)!.english}…</p> : <>
        {meaning && <p lang={htmlLang(meaning.lang)} className="text-xl leading-relaxed">{meaning.text}</p>}
        <dl className={names ? "space-y-3" : "grid grid-cols-[auto_1fr] gap-x-5 gap-y-2"}>
          {list.map((w) => (
            <div key={w.word} className={names ? "" : "contents"}>
              <dt className={names ? "font-verse text-xl" : "font-verse text-lg"}>{write(w.word)}</dt>
              <dd lang={htmlLang(w.lang)} className="text-ink/80">{w.text}</dd>
            </div>
          ))}
        </dl>
        {!checked && (
          <p className="text-sm text-ink/75">
            {translated && "Translated by AI (Sarvam 105B), not checked by a person. "}
            {inEnglish && `Shown in English where there is no good ${findLanguage(language)!.english} translation yet.`}
          </p>
        )}
        {explanation && (
          <div className="border-t border-deep/15 pt-4">
            <p lang={language}>{explanation}</p>
            <p className="mt-2 text-sm text-ink/75">Explanation written by AI (Sarvam 105B).</p>
          </div>
        )}
        </>}
      </div>
    </details>
  );
}
