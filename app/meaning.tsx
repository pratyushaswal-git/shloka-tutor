"use client";

import explanations from "@/lib/explanations.json";
import type { Language, Verse } from "@/lib/verses";
import { Choice } from "./choice";
import { save, useSaved } from "./saved";

const languages: { id: Language; label: string }[] = [
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "English" },
];

export function Meaning(props: {
  verse: Verse;
  write: (text: string) => string;
}) {
  const { verse, write } = props;
  const { meaning, names, words } = verse;
  const { language } = useSaved();
  const saved: Record<string, Partial<Record<Language, string>>> = explanations;
  const explanation = saved[verse.id]?.[language];

  return (
    <details className="group rounded-3xl bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 text-lg font-medium [&::-webkit-details-marker]:hidden">{names ? `The ${names.length} names in this shloka` : "What does it mean?"}<span aria-hidden className="text-2xl text-deep transition-transform group-open:rotate-45">+</span></summary>
      <div className="space-y-5 px-5 pb-6">
        <Choice label="Language" options={languages} value={language} onChange={(id) => save({ language: id })} />
        {meaning && <p lang={language} className="text-xl leading-relaxed">{meaning[language]}</p>}
        <dl className={names ? "space-y-3" : "grid grid-cols-[auto_1fr] gap-x-5 gap-y-2"}>
          {(names ?? words).map((w) => (
            <div key={w.word} className={names ? "" : "contents"}>
              <dt className={names ? "font-verse text-xl" : "font-verse text-lg"}>{write(w.word)}</dt>
              <dd lang={language} className="text-ink/80">{w[language]}</dd>
            </div>
          ))}
        </dl>
        {explanation && (
          <div className="border-t border-deep/15 pt-4">
            <p lang={language}>{explanation}</p>
            <p className="mt-2 text-sm text-ink/75">Explanation written by AI (Sarvam 105B).</p>
          </div>
        )}
      </div>
    </details>
  );
}
