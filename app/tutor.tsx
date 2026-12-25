"use client";

import { useState } from "react";
import { LEARNT, nextStep, progressOf, steps, type Step } from "@/lib/progress";
import { scripts } from "@/lib/script";
import { bookOf, books, findVerse } from "@/lib/verses";
import { Choice } from "./choice";
import { Recital } from "./recital";
import { save, useSaved } from "./saved";
import { VersePicker } from "./verse-picker";

export function Tutor() {
  const { verseId, script, progress } = useSaved();
  const [chosenStep, setChosenStep] = useState<Step | null>(null);

  const verse = findVerse(verseId)!;
  const book = bookOf(verse.id);
  const { verses } = book;
  const index = verses.indexOf(verse);
  const step = chosenStep ?? nextStep(progressOf(progress, verse.id));
  const learnt = verses.filter((v) => progressOf(progress, v.id).done === LEARNT).length;
  const toPractise = verses.filter((v) => progressOf(progress, v.id).weak.length > 0);

  function open(id: string, at: Step | null = null) {
    save({ verseId: id });
    // Fix the step now, so finishing it does not move the page on by itself.
    setChosenStep(at ?? nextStep(progressOf(progress, id)));
  }

  function openBook(title: string) {
    const { verses } = books.find((b) => b.title === title)!;
    open((verses.find((v) => progressOf(progress, v.id).done < LEARNT) ?? verses[0]).id);
  }

  return (
    <div className="mt-8 space-y-6">
      <Choice
        label="Text"
        options={books.map((b) => ({ id: b.title, label: b.title }))}
        value={book.title}
        onChange={openBook}
      />
      <div className="space-y-2">
        <p className="text-sm font-medium">{learnt} of {verses.length} {book.unit} learnt by heart</p>
        <progress className="h-2 w-full accent-orange-800" max={verses.length} value={learnt} aria-label={`${book.title} learnt`} />
        {toPractise.length > 0 && (
          <button
            className="min-h-11 rounded-full border border-orange-800 px-4 text-sm font-medium text-orange-900"
            onClick={() => {
              const next = toPractise.find((v) => verses.indexOf(v) > index) ?? toPractise[0];
              open(next.id, "gaps");
            }}
          >
            Practise missed words ({toPractise.length})
          </button>
        )}
      </div>

      <VersePicker book={book} verse={verse} progress={progress} onPick={open} />

      <Choice label="Read in" options={scripts} value={script} onChange={(id) => save({ script: id })} />
      <Choice label="Step" options={[...steps]} value={step} onChange={setChosenStep} />

      <Recital
        key={verse.id + step}
        verse={verse}
        step={step}
        onStep={setChosenStep}
        onNextVerse={index < verses.length - 1 ? () => open(verses[index + 1].id) : undefined}
      />
    </div>
  );
}
