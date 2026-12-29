"use client";

import { readings } from "@/lib/readings";
import type { Book, Verse } from "@/lib/verses";
import { Mode } from "./mode";
import { ReaderSettings } from "./reader-settings";
import { Select } from "./select";
import { TourButton } from "./tour";
import { PlayIcon } from "./word-sheet";

/** On a laptop: everything but the text, in a panel like the one in learning mode. Phones have the bar at the top instead. */
export function ReaderPanel(props: {
  book: Book;
  original: string;
  dark: boolean;
  /** The verse being recited, while the text plays or is paused. */
  spoken?: Verse;
  playing: boolean;
  failed: boolean;
  place?: Verse;
  onPlay: () => void;
  onStop: () => void;
  onBook: (id: string) => void;
  /** Just before a setting changes. */
  beforeChange: () => void;
}) {
  const { book, spoken, playing } = props;
  return (
    // Named again so that it keeps its own colours when the page is dark.
    <aside
      data-book={book.id}
      aria-label="Reading controls"
      className={`hidden overflow-y-auto text-white scheme-light lg:sticky lg:top-0 lg:block lg:h-dvh ${props.dark ? "bg-[color-mix(in_srgb,var(--deep)_40%,black)]" : "bg-deep"}`}
    >
      <div className="mx-auto max-w-md px-4 pt-8 pb-5">
        <div className="mb-3 flex items-center justify-between gap-3 pl-1">
          <p className="mr-auto text-lg font-semibold">Shloka Tutor</p>
          <TourButton className="grid" />
          <Mode mode="read" book={book.id} panel />
        </div>
        <div className="flex">
          <Select panel label="Text" options={readings.map((r) => ({ id: r.book.id, label: r.book.title }))} value={book.id} onChange={props.onBook} />
        </div>
        <div className="my-7 text-center">
          <p lang="hi" className="font-verse text-5xl leading-snug">{props.original}</p>
          <p className="mt-1 text-white/85">{book.about}</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 text-lg font-semibold text-deep transition hover:brightness-95 active:scale-[0.98]" onClick={props.onPlay}>
            <PlayIcon on={playing} />{playing ? "Pause" : spoken ? "Continue" : "Play from here"}
          </button>
          {spoken && <button aria-label="Stop playing" className="grid size-14 shrink-0 place-items-center rounded-full bg-black/20 pt-0! text-3xl leading-none transition hover:bg-black/30" onClick={props.onStop}>×</button>}
        </div>
        <p className="mt-2 min-h-6 text-center text-white/85">{spoken?.title}</p>
        {props.failed && <p role="alert" className="mb-2 rounded-2xl bg-white p-3 font-medium text-missed">The sound could not play. Check your connection, then tap Continue.</p>}
        {props.place && !spoken && (
          <a href={`#${props.place.id}`} className="mx-auto mb-3 flex min-h-11 w-fit items-center rounded-full border-2 border-white px-5 pt-[0.2em] font-medium">
            Continue from {props.place.title}
          </a>
        )}

        <div className="mt-3 border-t border-white/25 pt-5" onClickCapture={props.beforeChange} onChangeCapture={props.beforeChange}>
          <ReaderSettings panel />
        </div>
      </div>
    </aside>
  );
}
