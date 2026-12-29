"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { splitWords } from "@/lib/compare";
import { languages } from "@/lib/languages";
import { scriptCodes, scripts, toScript } from "@/lib/script";
import { bookOf, findVerse } from "@/lib/verses";
import { readIn, save, useSaved } from "./saved";
import { Select } from "./select";
import { PlayIcon } from "./word-sheet";

/** Shown by itself on the first visit, and again from the "?" button. */
export function Tour() {
  const { toured } = useSaved();
  return toured ? null : <Slides />;
}

export function TourButton({ className }: { className: string }) {
  return (
    <button aria-label="How to use this app" className={`size-11 shrink-0 place-items-center rounded-full bg-black/20 pt-0! text-lg font-semibold hover:bg-black/30 ${className}`} onClick={() => save({ toured: false })}>
      ?
    </button>
  );
}

const Gap = () => <span className="mx-[0.12em] inline-block h-[0.8em] w-12 rounded-full bg-deep/20 align-middle" />;
const Pill = ({ solid, children }: { solid?: boolean; children: ReactNode }) => (
  <span className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-5 pt-[0.2em] font-semibold ${solid ? "bg-deep text-ground" : "border-2 border-deep text-deep"}`}>{children}</span>
);

function Slides() {
  const { script, language } = useSaved();
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    dialog.current!.showModal();
  }, []);

  // The pictures are made from the first line of the app's own Chalisa, in the letters just chosen.
  const verse = findVerse("hanuman-chalisa-1")!;
  const book = bookOf(verse.id);
  const words = splitWords(verse.lines[0]).map((w) => toScript(w, script, verse.listenIn === "sa-IN"));
  const line = (draw: (word: string, i: number) => ReactNode) => (
    <p lang={`hi-${scriptCodes[script]}`} className="text-center font-verse text-lg leading-[1.75] text-balance min-[360px]:text-xl min-[360px]:leading-loose">
      {words.map((w, i) => <span key={i}>{draw(w, i)} </span>)}
    </p>
  );

  const slides: { title: string; text: string; picture: ReactNode; real?: boolean }[] = [
    {
      title: "Learn shlokas by heart",
      text: "First, choose the letters you read and the language for meanings. You can change them at any time.",
      real: true,
      picture: (
        <>
          {line((w) => w)}
          <div className="flex w-full gap-2.5">
            <Select label="Letters" options={scripts} value={script} onChange={readIn} />
            <Select label="Meanings" options={languages} value={language} onChange={(id) => save({ language: id })} />
          </div>
        </>
      ),
    },
    {
      title: "Pick a verse",
      text: "Choose a text at the top. Go verse by verse with the arrows, or open the full list to jump to one.",
      picture: (
        <>
          <p className="flex w-full items-center justify-between text-2xl font-semibold"><span>←</span>{verse.title}<span>→</span></p>
          <Pill solid>All {book.verses.length} {book.unit}</Pill>
        </>
      ),
    },
    {
      title: "Listen, then recite",
      text: "Tap Recite, allow the microphone, and say the verse aloud. The app shows which words you missed.",
      picture: (
        <>
          {line((w, i) =>
            i === 3 ? (
              <span className="inline-flex flex-col items-center rounded-lg bg-white px-2 align-baseline leading-normal">
                <span className="text-missed line-through decoration-2">{w}</span>
                <span lang="en" className="pb-1 font-sans text-sm leading-tight text-black/75">missed</span>
              </span>
            ) : w,
          )}
          <div className="flex gap-2.5"><Pill><PlayIcon on={false} />Listen</Pill><Pill solid>Recite</Pill></div>
        </>
      ),
    },
    {
      title: "Three steps to memory",
      text: "The words hide a little more at each step. Say the whole verse from memory, and its bead turns yellow.",
      picture: (
        <div className="w-full space-y-2 text-center">
          {[["Read along", () => false], ["Fill the gaps", (i: number) => i % 2 === 1], ["From memory", () => true]].map(([name, hides]) => (
            <div key={name as string}>
              <p className="text-sm font-medium text-deep">{name as string}</p>
              {line((w, i) => ((hides as (i: number) => boolean)(i) ? <Gap /> : w))}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Ask what it means",
      text: "Open “What does it mean?” under a verse. You can also ask a question about it aloud, and hear the answer.",
      picture: (
        <div className="w-full space-y-2.5">
          <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-deep px-4 py-2 text-ground">What can I offer?</p>
          <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-sm bg-card px-4 py-2">One can offer a leaf, a flower, a fruit, or water.</p>
          <p className="text-sm text-ink/75">Asked about Gita 9.26</p>
        </div>
      ),
    },
    {
      title: "Read the full text",
      text: "Switch to Read for your daily paath. Tap any word to hear it and see its meaning, or press Play to follow along.",
      picture: (
        <>
          <p className="flex rounded-full bg-deep/8 p-1 font-medium">
            <span className="px-4 pt-[0.45em] pb-1">Learn</span><span className="rounded-full bg-deep px-4 pt-[0.45em] pb-1 text-ground">Read</span>
          </p>
          {line((w, i) => <span className={i === 1 ? "said rounded-md" : ""}>{w}</span>)}
          <Pill solid><PlayIcon on={false} />Play</Pill>
        </>
      ),
    },
  ];
  const last = at === slides.length - 1;

  function go(to: number) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current!.scrollTo({ left: to * track.current!.clientWidth, behavior: calm ? "instant" : "smooth" });
  }

  return (
    <dialog
      ref={dialog}
      aria-label="How to use Shloka Tutor"
      className="mx-auto mt-auto mb-0 max-h-[95dvh] w-full max-w-lg overflow-x-hidden overflow-y-auto overscroll-contain rounded-t-3xl bg-card p-0 text-ink backdrop:bg-black/60 sm:mb-auto sm:rounded-3xl"
      onClose={() => save({ toured: true })}
      // A click on the dialog itself, not on something inside it, is on the backdrop.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="flex items-center justify-between pt-3 pr-2 pl-5">
        <p aria-live="polite" className="text-ink/80">{at + 1} of {slides.length}<span className="sr-only">: {slides[at].title}</span></p>
        <button className={`min-h-11 px-3 font-medium text-deep ${last ? "invisible" : ""}`} onClick={() => dialog.current!.close()}>Skip</button>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
        onScroll={(e) => e.target === e.currentTarget && setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {slides.map((s, i) => (
          <section key={s.title} inert={i !== at} className="flex w-full shrink-0 snap-center flex-col px-5">
            <div aria-hidden={!s.real} className="flex min-h-60 flex-1 flex-col items-center justify-center gap-5 rounded-3xl bg-ground p-4">{s.picture}</div>
            <h2 className="mt-5 text-2xl font-semibold">{s.title}</h2>
            <p className="mt-1 min-h-[4.5em] text-lg leading-normal text-ink/85">{s.text}</p>
          </section>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <button className={`min-h-14 rounded-full border-2 border-deep px-6 text-lg font-medium text-deep ${at === 0 ? "invisible" : ""}`} onClick={() => go(at - 1)}>Back</button>
        {/* Beads on a string, like the mala that counts the verses. */}
        <span aria-hidden className="relative flex items-center gap-2 max-[359px]:hidden">
          <span className="absolute inset-x-0 h-px bg-deep/40" />
          {slides.map((s, i) => <span key={s.title} className={`relative size-2.5 rounded-full border border-deep ${i <= at ? "bg-deep" : "bg-card"}`} />)}
        </span>
        <button className="min-h-14 rounded-full bg-deep px-7 text-lg font-semibold text-ground" onClick={() => (last ? dialog.current!.close() : go(at + 1))}>{last ? "Start" : "Next"}</button>
      </div>
    </dialog>
  );
}
