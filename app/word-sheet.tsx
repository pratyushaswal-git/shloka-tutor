"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { splitWords } from "@/lib/compare";
import { isChecked } from "@/lib/languages";
import { partsOf } from "@/lib/names";
import type { Verse } from "@/lib/verses";
import { save, useSaved } from "./saved";
import { nameMeaning, useTranslations, verseMeaning } from "./translations";
import type { useWordAudio } from "./use-word-audio";

/** The word tapped, or null for the number at the end, which stands for the whole verse. */
export type Tapped = { verse: Verse; position: number | null };

/** What this word means, from the names in it or the word list of the verse. */
function useWordMeaning({ verse, position }: Tapped) {
  const { language } = useSaved();
  const { translations, waiting } = useTranslations(language);
  const htmlLang = (id: string) => (id === "od" ? "or" : id);
  if (waiting) return { entries: [], translated: false };

  const word = position === null ? null : verse.lines.flatMap(splitWords)[position];
  let entries: { word: string; text: string; lang: string }[] = [];
  if (word && verse.names) {
    const held = partsOf(verse.lines, verse.names).flat().filter((p) => p.position === position && p.name !== null);
    entries = [...new Set(held.map((p) => p.name!))].map((i) => {
      const name = verse.names![i];
      return { word: name.word, ...nameMeaning(verse, name.word, language, translations) };
    });
  } else if (word) {
    // Word lists are kept in Hindi and English only.
    const shown = language === "hi" ? "hi" : "en";
    entries = verse.words
      .filter((w) => w.word === word || w.word.split(" ").includes(word))
      .slice(0, 1)
      .map((w) => ({ word: w.word, text: w[shown], lang: shown }));
  }
  const whole = verseMeaning(verse, language, translations);
  const texts = [...entries, ...(whole ? [whole] : [])];
  return {
    entries: entries.map((e) => ({ ...e, lang: htmlLang(e.lang) })),
    whole: whole && { ...whole, lang: htmlLang(whole.lang) },
    translated: texts.some((t) => !isChecked(t.lang as never)),
  };
}

export const PlayIcon = ({ on }: { on: boolean }) => (
  <svg aria-hidden viewBox="0 0 16 16" className="-mt-[0.2em] size-3.5 fill-current">
    <path d={on ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M3 1.5v13l11-6.5z"} />
  </svg>
);

/** Help with one word. It sits over the bottom of the page, so the text behind it stays where it was. */
export function WordSheet(props: {
  tapped: Tapped;
  span?: [number, number];
  audio: ReturnType<typeof useWordAudio>;
  write: (text: string) => string;
  lang: string;
  /** Whether this verse can also be learnt. */
  learnable: boolean;
  onClose: () => void;
}) {
  const { tapped, audio, write } = props;
  const { verse, position } = tapped;
  const { entries, whole, translated } = useWordMeaning(tapped);
  const word = position === null ? null : verse.lines.flatMap(splitWords)[position];
  const sheet = useRef<HTMLDivElement>(null);

  // Only when the sheet would cover the tapped word does the page move, and only as far as needed.
  useLayoutEffect(() => {
    const at = document.querySelector("[data-tapped]")?.getBoundingClientRect();
    const top = sheet.current!.getBoundingClientRect().top;
    if (at && at.bottom > top - 16) window.scrollBy({ top: at.bottom - top + 16, behavior: "instant" });
    // The verse number is how the keyboard and screen readers get here, so take them along.
    if (tapped.position === null) sheet.current!.focus({ preventScroll: true });
  }, [tapped]);

  const button = "flex min-h-12 items-center justify-center gap-2 rounded-full px-4 font-medium transition active:scale-[0.98]";
  const control = (what: "word" | "slow" | "verse", label: string, look: string) => (
    <button
      className={`${button} ${look}`}
      onClick={() => (audio.playing === what ? audio.stop() : audio.play(verse.id, what, props.span))}
    >
      <PlayIcon on={audio.playing === what} />{label}
    </button>
  );

  return (
    <div
      ref={sheet}
      tabIndex={-1}
      role="dialog"
      aria-label={word ? `${write(word)}, ${verse.title}` : verse.title}
      className="fixed inset-x-0 bottom-0 z-20 lg:left-[26rem] mx-auto max-h-[55dvh] max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border-t border-deep/20 bg-card px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-ink outline-none shadow-[0_-0.5rem_2.5rem_rgb(0_0_0/0.22)]"
    >
      <div className="flex items-start justify-between gap-3">
        {word ? (
          <p lang={props.lang} className="font-verse text-3xl leading-snug wrap-anywhere text-deep">{write(word)}</p>
        ) : (
          <p className="text-2xl leading-snug font-semibold text-deep">{verse.title}</p>
        )}
        <button aria-label="Close" className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full pt-0! text-3xl leading-none hover:bg-deep/8" onClick={props.onClose}>×</button>
      </div>
      {entries.map((e) => (
        <p key={e.word} className="text-lg">
          {/* Named again only when the meaning is of a part of the word, or of a longer phrase. */}
          {(entries.length > 1 || e.word !== word) && <span lang={props.lang} className="font-verse">{write(e.word)} – </span>}
          <span lang={e.lang}>{e.text}</span>
        </p>
      ))}
      <div className="mt-3 flex flex-wrap gap-2">
        {word && control("word", "Hear", "bg-deep text-ground hover:brightness-110")}
        {word && control("slow", "Slow", "border-2 border-deep text-deep hover:bg-deep/8")}
        {control("verse", "Whole verse", word ? "border-2 border-deep text-deep hover:bg-deep/8" : "bg-deep text-ground hover:brightness-110")}
      </div>
      {audio.failed && <p role="alert" className="mt-3 font-medium text-missed">The sound could not play. Check your connection and tap the word again.</p>}
      {whole && (
        <div className="mt-4 border-t border-deep/20 pt-3">
          <p className="text-sm text-ink/75">Meaning of the verse</p>
          <p lang={whole.lang} className="mt-1 text-lg leading-relaxed">{whole.text}</p>
        </div>
      )}
      {translated && <p className="mt-2 text-sm text-ink/75">Translated by AI (Sarvam 105B), not checked by a person.</p>}
      {props.learnable && (
        <Link href="/" className="mt-3 flex min-h-11 items-center font-medium text-deep" onClick={() => save({ verseId: verse.id })}>
          Learn {verse.title} →
        </Link>
      )}
    </div>
  );
}
