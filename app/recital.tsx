"use client";

import { useRef, useState, type ReactNode } from "react";
import { splitWords, type Comparison, type WordResult } from "@/lib/compare";
import { languages, type LanguageId } from "@/lib/languages";
import { missedNames } from "@/lib/names";
import { afterRecital, hiddenWords, progressOf, steps, type Step, type VerseProgress } from "@/lib/progress";
import { scriptCodes, scripts, toScript, type Script } from "@/lib/script";
import type { Verse } from "@/lib/verses";
import { Ask } from "./ask";
import { Meaning } from "./meaning";
import { getSaved, save, useSaved } from "./saved";
import { Select } from "./select";
import { nameMeaning, useTranslations } from "./translations";
import { MAX_MS, pauseAudio, useRecorder } from "./use-recorder";

type Result = Comparison & { transcript: string; before: VerseProgress };

const styles: Record<WordResult["status"], string> = {
  ok: "text-correct",
  wrong: "text-changed",
  missed: "text-missed line-through decoration-2",
};

const hints: Record<Step, string> = {
  read: "Listen first, then recite as you read.",
  gaps: "Recite the whole verse, filling in the hidden words.",
  memory: "Recite the whole verse from memory.",
};

const languageOf: Partial<Record<Script, LanguageId>> = {
  bengali: "bn", gujarati: "gu", gurmukhi: "pa", kannada: "kn", malayalam: "ml", odia: "od", tamil: "ta", telugu: "te",
};

const missedIn = (lines: WordResult[][]) => lines.flat().flatMap((w, i) => (w.status === "ok" ? [] : [i]));

export function Recital(props: {
  verse: Verse;
  step: Step;
  onStep: (step: Step) => void;
  onNextVerse?: () => void;
  children?: ReactNode;
}) {
  const { verse, step } = props;
  const { script, progress, language } = useSaved();
  const { translations, waiting } = useTranslations(language);
  const [state, setState] = useState<"idle" | "checking" | "asking">("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [heardShare, setHeardShare] = useState<number | null>(null);
  const player = useRef<HTMLAudioElement>(null);
  const { recording, start, stop, left } = useRecorder(check);

  function show(next: Result) {
    setResult(next);
    const words = next.lines.flat();
    // Stay on this step, so saving the progress does not replace the result with the next step.
    props.onStep(step);
    const after = afterRecital(next.before, step, words.length, missedIn(next.lines));
    save({ progress: { ...getSaved().progress, [verse.id]: after } });
  }

  async function check(audio: File) {
    setState("checking");
    try {
      const form = new FormData();
      form.set("verse", verse.id);
      form.set("audio", audio);
      const response = await fetch("/api/check", { method: "POST", body: form });
      const body = await response.json();
      if (!response.ok) setError(body.error);
      else if (!left.current) show({ ...body, before: progressOf(getSaved().progress, verse.id) });
    } catch {
      // No connection, or a reply that did not come from our own code.
      setError("Your recitation could not be checked. Check your connection and recite again.");
    }
    setState("idle");
  }

  async function record() {
    setError("");
    setResult(null);
    if (!(await start())) setError("Allow the microphone to recite.");
  }

  /** Saaras can mishear, so the learner has the last word. */
  function countAsRight(position: number) {
    if (!result) return;
    let i = 0;
    const lines = result.lines.map((line) =>
      line.map((w): WordResult => (i++ === position ? { word: w.word, status: "ok" } : w)),
    );
    show({ ...result, lines });
  }

  const write = (text: string) => toScript(text, script, verse.listenIn === "sa-IN");
  const lang = `${verse.listenIn.slice(0, 2)}-${scriptCodes[script]}`;

  const lines = verse.lines.map(splitWords);
  const count = lines.flat().length;
  const hidden = hiddenWords(step, count, progressOf(progress, verse.id).weak);
  const starts = lines.map((_, i) => lines.slice(0, i).flat().length);
  const missed = result ? missedIn(result.lines) : [];
  const namesMissed =
    result && verse.names ? missedNames(verse.lines, verse.names, result.lines.flat(), result.transcript) : [];
  const following = steps[steps.findIndex((s) => s.id === step) + 1];
  const dandas = script === "devanagari" ? ["।", "॥"] : ["", ""];

  /** Someone who picks Telugu letters most likely wants Telugu meanings too. They can still change either. */
  function readIn(id: Script) {
    const own = languageOf[id];
    save(own ? { script: id, language: own } : { script: id });
  }

  function listen() {
    const audio = player.current!;
    if (!audio.paused) return audio.pause();
    pauseAudio();
    setError("");
    audio.play().catch(() => setError("The audio could not play. Check your connection and try again."));
  }

  const main = "flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-deep px-5 text-lg font-semibold text-white hover:brightness-110 disabled:opacity-60";
  const other = "relative flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-deep bg-white px-5 text-lg font-medium text-deep hover:bg-deep/8 disabled:opacity-60";
  const forward =
    result && missed.length === 0
      ? following
        ? { label: `Next: ${following.label}`, go: () => props.onStep(following.id) }
        : props.onNextVerse && { label: "Next verse", go: props.onNextVerse }
      : undefined;

  return (
    <>
      <section
        lang={lang}
        aria-label="Verse"
        className={`flex flex-col justify-center gap-y-3 py-9 text-center font-verse leading-[1.7] text-balance wrap-anywhere lg:py-14 ${script === "devanagari" ? "text-[1.75rem] lg:text-4xl" : "text-[1.4375rem] lg:text-3xl"}`}
      >
        {lines.map((words, l) => (
          <p key={l}>
            {words.map((word, w) => {
              const position = starts[l] + w;
              const checked = result?.lines[l][w];
              if (checked && checked.status !== "ok")
                return (
                  <span key={w}>
                    <button className="my-1 inline-flex flex-col items-center rounded-lg bg-white px-2 pt-0! align-baseline" onClick={() => countAsRight(position)}>
                      <span className={styles[checked.status]}>{write(word)}</span>
                      <span lang="en" className="pb-1 font-sans text-sm leading-tight text-ink/80">
                        {checked.status === "missed" ? "missed" : `heard ${write(checked.heard ?? "")}`}
                      </span>
                    </button>{" "}
                  </span>
                );
              if (!checked && hidden.has(position))
                return (
                  <span key={w}>
                    <span aria-hidden className="inline-block h-[0.9em] w-16 rounded-full bg-deep/15 align-middle" />
                    <span lang="en" className="sr-only">hidden word</span>{" "}
                  </span>
                );
              return <span key={w} className={checked && styles.ok}>{write(word)} </span>;
            })}
            <span aria-hidden className="-ml-[0.12em] text-deep">{dandas[l]}</span>
          </p>
        ))}
      </section>

      <div aria-live="polite" className="mb-6 space-y-3 text-center text-lg">
        {error ? (
          <p className="font-medium text-missed">{error}</p>
        ) : result ? (
          <>
            <p className="text-2xl font-semibold">
              {missed.length > 0
                ? `${count - missed.length} of ${count} words right`
                : following
                  ? "Every word right"
                  : "You know this verse by heart"}
            </p>
            {namesMissed.length > 0 && (
              <div className="rounded-3xl bg-white p-5 text-left">
                <p className="font-medium">{namesMissed.length === 1 ? "Name missed" : "Names missed"}</p>
                <ul className="mt-1 space-y-2">
                  {namesMissed.map((n) => ({ ...n, meaning: nameMeaning(verse, n.word, language, translations) })).map((n) => (
                    <li key={n.word}>
                      <span lang={lang} className="block font-verse text-xl text-missed">{write(n.word)}</span>
                      {!waiting && <span lang={n.meaning.lang === "od" ? "or" : n.meaning.lang} className="text-ink/80">{n.meaning.text}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {missed.length > 0 && <p className="text-ink/80">Marked wrongly? Tap the word to count it as right.</p>}
            {/* In tests, only noise as loud as the voice spoiled this much of a verse. */}
            {missed.length > count / 4 && (
              <p className="text-ink/80">Said more than this? Try a quieter place, or hold the phone closer.</p>
            )}
            <p className="text-base text-ink/80">
              Saaras heard: <span lang={lang} className="font-verse">{write(result.transcript.replace(/[।॥]/g, ""))}</span>
            </p>
            {result.extra.length > 0 && <p className="text-base text-ink/80">Extra words: {write(result.extra.join(", "))}</p>}
          </>
        ) : (
          <p className="text-ink/80">{recording ? "Listening. Tap Stop when you finish." : hints[step]}</p>
        )}
      </div>

      <div className="space-y-4 pb-6">
        <div className="flex gap-2.5">
          <Select label="Letters" options={scripts} value={script} onChange={readIn} />
          <Select label="Meanings" options={languages} value={language} onChange={(id) => save({ language: id })} />
        </div>
        {(verse.meaning || verse.names) && <Meaning verse={verse} write={write} />}
        {(verse.meaning || verse.names) && (
          <Ask
            verse={verse}
            language={language}
            disabled={recording || state === "checking"}
            onBusy={(busy) => setState(busy ? "asking" : "idle")}
          />
        )}
        {props.children}
      </div>

      <div className="sticky bottom-0 -mx-4 mt-auto border-t border-deep/20 bg-ground px-4 py-3 lg:mx-0 lg:px-0 lg:pb-6">
        <audio
          ref={player}
          preload="none"
          src={`/audio/${verse.id}.mp3`}
          onPlay={() => setHeardShare(0)}
          onTimeUpdate={(e) => !e.currentTarget.paused && setHeardShare(e.currentTarget.currentTime / e.currentTarget.duration || 0)}
          onPause={() => setHeardShare(null)}
        />
        {recording ? (
          <button className={`${main} relative w-full overflow-hidden`} onClick={() => stop()}>
            <span aria-hidden className="absolute inset-0 origin-left bg-black/30" style={{ animation: `time-left ${MAX_MS}ms linear both` }} />
            <span aria-hidden className="animate-listening relative size-3 rounded-full bg-white" style={{ animation: "listening 1.2s ease-in-out infinite" }} />
            <span className="relative">Stop and check</span>
          </button>
        ) : (
          <div className="flex gap-2.5">
            {forward ? (
              <button className={other} disabled={state !== "idle"} onClick={record}>Again</button>
            ) : (
              <button className={other} disabled={state !== "idle"} onClick={listen}>
                {heardShare !== null && (
                  <span aria-hidden className="absolute inset-0 origin-left bg-deep/15 transition-transform duration-300 ease-linear" style={{ transform: `scaleX(${heardShare})` }} />
                )}
                <svg aria-hidden viewBox="0 0 16 16" className="relative size-4 fill-current">
                  <path d={heardShare === null ? "M3 1.5v13l11-6.5z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} />
                </svg>
                <span className="relative">{heardShare === null ? "Listen" : "Pause"}</span>
              </button>
            )}
            {forward ? (
              <button className={main} onClick={forward.go}>{forward.label}</button>
            ) : (
              <button className={main} disabled={state !== "idle"} onClick={record}>
                {state === "checking" ? "Checking…" : result ? "Recite again" : "Recite"}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
