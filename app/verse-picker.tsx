"use client";

import { useRef } from "react";
import { LEARNT, progressOf, stateOf, type Progress, type VerseState } from "@/lib/progress";
import type { Book, Verse } from "@/lib/verses";

/** Verses are known by number; the opening and closing dohas keep their full name. */
const shortName = (verse: Verse) => verse.title.match(/^(?:Shloka|Chaupai|Gita) ([\d.]+)$/)?.[1] ?? verse.title;

const looks: Record<VerseState, string> = {
  new: "border border-ink/55 bg-white",
  started: "border-2 border-deep bg-deep/15",
  practise: "border-2 border-dashed border-deep bg-white",
  learnt: "bg-deep text-white",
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
  const move = "size-12 shrink-0 rounded-full text-2xl hover:bg-white/15 disabled:opacity-30";

  function show() {
    dialog.current?.showModal();
    const current = dialog.current?.querySelector<HTMLElement>("[aria-current]");
    current?.focus();
    current?.scrollIntoView({ block: "center" });
  }

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="flex w-full items-center justify-between">
        <button className={move} aria-label="Previous" disabled={index === 0} onClick={() => onPick(book.verses[index - 1].id)}>←</button>
        <p className={`text-center leading-none font-semibold ${verse.title.length > 11 ? "text-xl min-[360px]:text-2xl" : "text-[1.625rem] whitespace-nowrap min-[360px]:text-[2.125rem]"}`}>{verse.title}</p>
        <button className={move} aria-label="Next" disabled={index === book.verses.length - 1} onClick={() => onPick(book.verses[index + 1].id)}>→</button>
      </div>
      <button
        className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-medium text-deep transition hover:bg-white/90 active:scale-[0.98]"
        aria-haspopup="dialog"
        onClick={show}
      >
        <svg aria-hidden viewBox="0 0 16 16" className="-mt-[0.2em] size-4 fill-current">
          <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
        </svg>
        All {book.verses.length} {book.unit}
      </button>

      <dialog
        ref={dialog}
        aria-label={`Choose from ${book.title}`}
        className="mx-auto mt-auto mb-0 max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-ground p-0 text-ink backdrop:bg-black/60 sm:mb-auto sm:rounded-3xl"
        // A click on the dialog itself, not on something inside it, is on the backdrop.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="sticky top-0 z-10 bg-ground px-4 pt-3 pb-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">{book.title}</h2>
            <button className="min-h-11 rounded-full px-3 font-medium text-deep hover:bg-deep/8" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          <ul className="mt-1 flex gap-4 text-sm">
            <li className="flex items-center gap-1.5"><span className={`size-4 rounded-full ${looks.learnt}`} />Learnt</li>
            <li className="flex items-center gap-1.5"><span className={`size-4 rounded-full ${looks.started}`} />Started</li>
            <li className="flex items-center gap-1.5"><span className={`size-4 rounded-full ${looks.practise}`} />Words to practise</li>
          </ul>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] gap-2.5 px-4 pt-1.5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {book.verses.map((v) => {
            const verseProgress = progressOf(progress, v.id);
            const state = stateOf(verseProgress);
            const name = shortName(v);
            return (
              <button
                key={v.id}
                aria-current={v === verse ? "true" : undefined}
                aria-label={v.title + { new: "", started: `, ${verseProgress.done} of ${LEARNT} steps done`, practise: ", practise", learnt: ", learnt" }[state]}
                className={`h-13 rounded-full text-lg leading-tight font-medium ${looks[state]} ${name === v.title ? "col-span-full" : "w-13 justify-self-center"} ${v === verse ? "font-bold outline-3 outline-offset-2 outline-deep" : ""}`}
                onClick={() => {
                  dialog.current?.close();
                  onPick(v.id);
                }}
              >
                {name}
                {state === "started" && <span className="block text-xs leading-none">{verseProgress.done}/{LEARNT}</span>}
              </button>
            );
          })}
        </div>
      </dialog>
    </div>
  );
}
