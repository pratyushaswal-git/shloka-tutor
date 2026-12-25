"use client";

import { useState } from "react";
import explanations from "@/lib/explanations.json";
import type { Language, Verse } from "@/lib/verses";
import { Choice } from "./choice";

const languages: { id: Language; label: string }[] = [
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "English" },
];

export function Meaning({ verse, write }: { verse: Verse; write: (text: string) => string }) {
  const [language, setLanguage] = useState<Language>("hi");
  const saved: Record<string, Record<Language, string>> = explanations;

  return (
    <details className="rounded-2xl bg-white p-6 shadow-sm">
      <summary className="cursor-pointer font-medium">What does it mean?</summary>
      <div className="mt-4 space-y-5">
        <Choice label="Language" options={languages} value={language} onChange={setLanguage} />
        <p lang={language} className="text-lg">{verse.meaning[language]}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
          {verse.words.map((w) => (
            <div key={w.word} className="contents">
              <dt className="font-verse">{write(w.word)}</dt>
              <dd lang={language} className="text-stone-600">{w[language]}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-stone-200 pt-4">
          <p lang={language}>{saved[verse.id][language]}</p>
          <p className="mt-2 text-sm text-stone-500">Explanation written by AI (Sarvam 105B).</p>
        </div>
      </div>
    </details>
  );
}
