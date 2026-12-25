"use client";

import { useEffect, useRef, useState } from "react";
import { splitWords, type Comparison, type WordResult } from "@/lib/compare";
import { afterRecital, hiddenWords, progressOf, steps, type Step, type VerseProgress } from "@/lib/progress";
import { toScript } from "@/lib/script";
import type { Verse } from "@/lib/verses";
import { Meaning } from "./meaning";
import { getSaved, save, useSaved } from "./saved";

type Result = Comparison & { transcript: string; before: VerseProgress };

// Saaras accepts up to 30 seconds per request.
const MAX_MS = 28_000;

const styles: Record<WordResult["status"], string> = {
  ok: "text-emerald-800",
  wrong: "text-amber-800 underline decoration-wavy underline-offset-8",
  missed: "text-red-700 line-through",
};

const missedIn = (lines: WordResult[][]) => lines.flat().flatMap((w, i) => (w.status === "ok" ? [] : [i]));

export function Recital(props: {
  verse: Verse;
  step: Step;
  onStep: (step: Step) => void;
  onNextVerse?: () => void;
}) {
  const { verse, step } = props;
  const { script, progress } = useSaved();
  const [state, setState] = useState<"idle" | "recording" | "checking">("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const player = useRef<HTMLAudioElement>(null);
  const left = useRef(false);

  // Leaving the verse throws away any recording in progress.
  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      recorder.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function show(next: Result) {
    setResult(next);
    const words = next.lines.flat();
    // Stay on this step, so saving the progress does not replace the result with the next step.
    props.onStep(step);
    const after = afterRecital(next.before, step, words.length, missedIn(next.lines));
    save({ progress: { ...getSaved().progress, [verse.id]: after } });
  }

  async function check(audio: Blob) {
    setState("checking");
    try {
      const form = new FormData();
      form.set("verse", verse.id);
      form.set("audio", audio, audio.type.includes("mp4") ? "recitation.mp4" : "recitation.webm");
      const response = await fetch("/api/check", { method: "POST", body: form });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      if (!left.current) show({ ...body, before: progressOf(getSaved().progress, verse.id) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setState("idle");
  }

  async function record() {
    setError("");
    setResult(null);
    player.current?.pause();
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setError("Allow the microphone to recite.");
      return;
    }
    if (left.current) return stream.getTracks().forEach((t) => t.stop());
    const chunks: Blob[] = [];
    const current = new MediaRecorder(stream, { audioBitsPerSecond: 64_000 });
    const timer = setTimeout(() => current.stop(), MAX_MS);
    current.ondataavailable = (e) => chunks.push(e.data);
    current.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      if (!left.current) check(new Blob(chunks, { type: current.mimeType }));
    };
    recorder.current = current;
    current.start();
    setState("recording");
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
  const lang = verse.listenIn.slice(0, 2) + { devanagari: "", roman: "-Latn", tamil: "-Taml" }[script];

  const lines = verse.lines.map(splitWords);
  const count = lines.flat().length;
  const hidden = hiddenWords(step, count, progressOf(progress, verse.id).weak);
  const starts = lines.map((_, i) => lines.slice(0, i).flat().length);
  const missed = result ? missedIn(result.lines) : [];
  const following = steps[steps.findIndex((s) => s.id === step) + 1];
  const action = "min-h-12 rounded-full bg-emerald-800 px-6 font-medium text-white";

  return (
    <>
      <section lang={lang} className="rounded-2xl bg-white p-6 font-verse text-2xl leading-loose shadow-sm">
        {step === "read" && !result
          ? verse.lines.map((line) => <p key={line}>{write(line)}</p>)
          : lines.map((words, l) => (
              <p key={l}>
                {words.map((word, w) => {
                  const position = starts[l] + w;
                  const checked = result?.lines[l][w];
                  if (!checked)
                    return hidden.has(position) ? (
                      <span key={w}>
                        <span aria-hidden className="inline-block w-14 border-b-2 border-stone-400">&nbsp;</span>
                        <span lang="en" className="sr-only">hidden word</span>{" "}
                      </span>
                    ) : (
                      <span key={w}>{write(word)} </span>
                    );
                  if (checked.status === "ok") return <span key={w} className={styles.ok}>{write(word)} </span>;
                  return (
                    <button key={w} className="mr-2" onClick={() => countAsRight(position)}>
                      <span className={styles[checked.status]}>{write(word)}</span>
                      <span lang="en" className="ml-1 font-sans text-xs text-stone-600">
                        {checked.status === "missed" ? "missed" : `heard ${write(checked.heard ?? "")}`}
                      </span>
                    </button>
                  );
                })}
              </p>
            ))}
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button
          className="min-h-12 rounded-full bg-orange-800 px-6 font-medium text-white disabled:opacity-50"
          disabled={state === "checking"}
          onClick={() => (state === "recording" ? recorder.current?.stop() : record())}
        >
          {state === "recording" ? "Stop and check" : state === "checking" ? "Checking…" : result ? "Recite again" : "Recite"}
        </button>
        {result && missed.length === 0 && following && (
          <button className={action} onClick={() => props.onStep(following.id)}>Next step: {following.label}</button>
        )}
        {result && missed.length === 0 && !following && props.onNextVerse && (
          <button className={action} onClick={props.onNextVerse}>Next verse</button>
        )}
      </div>

      <div aria-live="polite" className="space-y-1">
        {error && <p className="text-red-700">{error}</p>}
        {result && (
          <>
            <p className="font-medium">
              {count - missed.length} of {count} words right.
              {missed.length === 0 && !following && " You know this verse by heart!"}
            </p>
            {missed.length > 0 && (
              <p className="text-stone-600">Marked wrongly? Tap the word to count it as right.</p>
            )}
            <p className="text-stone-600">
              Saaras heard: <span lang={lang} className="font-verse">{write(result.transcript.replace(/[।॥]/g, ""))}</span>
            </p>
            {result.extra.length > 0 && <p className="text-stone-600">Extra words: {write(result.extra.join(", "))}</p>}
          </>
        )}
      </div>

      <div>
        <p className="mb-1 text-sm font-medium">Listen</p>
        <audio ref={player} controls preload="none" className="w-full" src={`/audio/${verse.id}.mp3`} aria-label="Listen to the verse" />
      </div>

      <Meaning verse={verse} write={write} />
    </>
  );
}
