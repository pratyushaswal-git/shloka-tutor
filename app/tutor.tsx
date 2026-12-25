"use client";

import { useState } from "react";
import { LEARNT, nextStep, progressOf, stateOf, steps, type Step } from "@/lib/progress";
import { bookOf, books, findVerse } from "@/lib/verses";
import { Choice } from "./choice";
import { Mala } from "./mala";
import { Recital } from "./recital";
import { save, useSaved } from "./saved";
import { VersePicker } from "./verse-picker";

export function Tutor() {
  const { verseId, progress } = useSaved();
  const [chosenStep, setChosenStep] = useState<Step | null>(null);

  const verse = findVerse(verseId)!;
  const book = bookOf(verse.id);
  const { verses } = book;
  const index = verses.indexOf(verse);
  const { done } = progressOf(progress, verse.id);
  const step = chosenStep ?? nextStep(progressOf(progress, verse.id));
  const states = verses.map((v) => stateOf(progressOf(progress, v.id)));
  const learnt = states.filter((s) => s === "learnt").length;
  const toPractise = verses.filter((_, i) => states[i] === "practise");

  function open(id: string, at: Step | null = null) {
    save({ verseId: id });
    // Fix the step now, so finishing it does not move the page on by itself.
    setChosenStep(at ?? nextStep(progressOf(progress, id)));
  }

  function openBook(id: string) {
    const { verses } = books.find((b) => b.id === id)!;
    open((verses.find((v) => progressOf(progress, v.id).done < LEARNT) ?? verses[0]).id);
  }

  return (
    <div data-book={book.id} className="min-h-dvh bg-ground text-ink lg:grid lg:grid-cols-[26rem_1fr]">
      <header className="bg-deep text-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto">
        <div className="mx-auto max-w-md px-4 pt-4 pb-5 lg:pt-8">
          <h1 className="mb-3 px-1 text-lg font-semibold">Shloka Tutor</h1>
          <Choice
            tone="panel"
            label="Text"
            options={books.map((b) => ({ id: b.id, label: b.short }))}
            value={book.id}
            onChange={openBook}
          />
          <div className="mt-4 text-center lg:mt-10 lg:mb-8">
            <p lang="hi" className="hidden font-verse text-5xl leading-snug lg:block">{book.original}</p>
            <h2 className="text-2xl leading-tight font-semibold lg:mt-1">{book.title}</h2>
            <p className="mt-1 hidden text-white/85 lg:block">{book.about}</p>
          </div>
          {verses.length > 1 ? (
            <div className="relative mt-3">
              <Mala states={states} current={index} />
              <div className="absolute inset-x-[9.5%] top-0 flex h-[74%] flex-col items-center justify-center">
                <VersePicker book={book} verse={verse} progress={progress} onPick={open} />
              </div>
            </div>
          ) : (
            <p className="mt-6 mb-3 text-center text-[2.125rem] leading-none font-semibold">{verse.title}</p>
          )}
          <p className="mt-1 text-center text-[0.9375rem] text-white/85">{learnt} of {verses.length} learnt by heart</p>
          {toPractise.length > 0 && (
            <button
              className="mx-auto mt-2 block min-h-11 rounded-full border-2 border-haldi px-5 font-medium"
              onClick={() => {
                const next = toPractise.find((v) => verses.indexOf(v) > index) ?? toPractise[0];
                open(next.id, "gaps");
              }}
            >
              Practise missed words ({toPractise.length})
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pt-5 lg:min-h-dvh lg:px-10 lg:pt-10">
        <Choice
          label="Step"
          options={steps.map((s, i) => ({ ...s, done: i < done }))}
          value={step}
          onChange={setChosenStep}
        />
        <Recital
          key={verse.id + step}
          verse={verse}
          step={step}
          onStep={setChosenStep}
          onNextVerse={index < verses.length - 1 ? () => open(verses[index + 1].id) : undefined}
        >
          {book.source && (
            <p className="text-sm text-ink/75">
              Text from <a className="underline" href={book.source.url}>{book.source.name}</a>, {book.source.licence}
            </p>
          )}
        </Recital>
      </main>
    </div>
  );
}
