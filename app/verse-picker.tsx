"use client";

import { useRef } from "react";
import { LEARNT, progressOf, type Progress } from "@/lib/progress";
import type { Book, Verse } from "@/lib/verses";

/** Verses are known by number; the opening and closing dohas keep their full name. */
const shortName = (verse: Verse) => verse.title.match(/^(?:Shloka|Chaupai) (\d+)$/)?.[1] ?? verse.title;

const looks = {
  new: "border-stone-300 bg-white",
  started: "border-green-800 bg-white text-green-900",
  practise: "border-orange-800 border-dashed bg-orange-100 text-orange-900",
  learnt: "border-green-800 bg-green-100 text-green-900",
};

export function VersePicker(props: {
  book: Book;
  verse: Verse;
  progress: Progress;
  onPick: (id: string) => void;
}) {
  const { book, verse, progress, onPick } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const index = book.verses.indexOf(verse);
  const move = "min-h-11 min-w-11 rounded-full border border-stone-300 bg-white text-lg disabled:opacity-40";

  function show() {
    dialog.current?.showModal();
    const current = dialog.current?.querySelector<HTMLElement>("[aria-current]");
    current?.focus();
    current?.scrollIntoView({ block: "center" });
  }

  function stateOf(id: string) {
    const { done, weak } = progressOf(progress, id);
    const state = weak.length > 0 ? "practise" : done === LEARNT ? "learnt" : done > 0 ? "started" : "new";
    return { state, done } as const;
  }

  if (book.verses.length === 1) return <p className="font-medium">{verse.title}</p>;

  return (
    <div className="flex items-center gap-2">
      <button className={move} aria-label="Previous" disabled={index === 0} onClick={() => onPick(book.verses[index - 1].id)}>←</button>
      <button
        className="min-h-11 flex-1 rounded-full border border-orange-800 bg-white px-4 font-medium text-orange-900"
        aria-haspopup="dialog"
        onClick={show}
      >
        {verse.title} <span className="text-sm font-normal text-stone-600">· see all</span>
      </button>
      <button className={move} aria-label="Next" disabled={index === book.verses.length - 1} onClick={() => onPick(book.verses[index + 1].id)}>→</button>

      <dialog
        ref={dialog}
        aria-label={`Choose from ${book.title}`}
        className="m-auto max-h-[85dvh] w-[min(32rem,calc(100%-2rem))] overflow-y-auto rounded-2xl bg-[#fdf8ef] p-0 text-stone-900 backdrop:bg-black/40"
        // A click on the dialog itself, not on something inside it, is on the backdrop.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="sticky top-0 bg-[#fdf8ef] px-4 py-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">{book.title}</h2>
            <button className="min-h-11 px-3 text-sm font-medium text-orange-900" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          <ul className="flex gap-2 text-xs">
            <li className={`rounded-full border px-2 py-1 ${looks.learnt}`}>✓ Learnt</li>
            <li className={`rounded-full border px-2 py-1 ${looks.started}`}>1/{LEARNT} Steps done</li>
            <li className={`rounded-full border px-2 py-1 ${looks.practise}`}>Practise</li>
          </ul>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-2 px-4 pt-1.5 pb-4">
          {book.verses.map((v) => {
            const { state, done } = stateOf(v.id);
            const name = shortName(v);
            return (
              <button
                key={v.id}
                aria-current={v === verse ? "true" : undefined}
                aria-label={v.title + { new: "", started: `, ${done} of ${LEARNT} steps done`, practise: ", practise", learnt: ", learnt" }[state]}
                className={`min-h-12 rounded-lg border text-base ${looks[state]} ${name === v.title ? "col-span-full" : ""} ${v === verse ? "outline-3 outline-offset-1 outline-orange-800 font-bold" : ""}`}
                onClick={() => {
                  dialog.current?.close();
                  onPick(v.id);
                }}
              >
                {name}{state === "learnt" && <span className="text-xs"> ✓</span>}
                {state === "started" && <span className="block text-xs leading-none">{done}/{LEARNT}</span>}
              </button>
            );
          })}
        </div>
      </dialog>
    </div>
  );
}
