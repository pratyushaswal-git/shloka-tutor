"use client";

import explanations from "@/lib/explanations.json";
import type { Language, Verse } from "@/lib/verses";
import { Choice } from "./choice";
import { save, useSaved } from "./saved";

const languages: { id: Language; label: string }[] = [
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "English" },
];

export function Meaning({ verse, write }: { verse: Verse; write: (text: string) => string }) {
  const { language } = useSaved();
  const saved: Record<string, Partial<Record<Language, string>>> = explanations;
  const explanation = saved[verse.id]?.[language];

  return (
    <details className="rounded-2xl bg-white p-6 shadow-sm">
      <summary className="cursor-pointer font-medium">What does it mean?</summary>
      <div className="mt-4 space-y-5">
        <Choice label="Language" options={languages} value={language} onChange={(id) => save({ language: id })} />
        <p lang={language} className="text-lg">{verse.meaning[language]}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
          {verse.words.map((w) => (
            <div key={w.word} className="contents">
              <dt className="font-verse">{write(w.word)}</dt>
              <dd lang={language} className="text-stone-600">{w[language]}</dd>
            </div>
          ))}
        </dl>
        {explanation && (
          <div className="border-t border-stone-200 pt-4">
            <p lang={language}>{explanation}</p>
            <p className="mt-2 text-sm text-stone-500">Explanation written by AI (Sarvam 105B).</p>
          </div>
        )}
      </div>
    </details>
  );
}
