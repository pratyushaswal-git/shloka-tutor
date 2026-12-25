"use client";

import { useEffect, useRef, useState } from "react";
import type { Comparison, WordResult } from "@/lib/compare";
import { scripts, toScript, type Script } from "@/lib/script";
import { verses } from "@/lib/verses";
import { Choice } from "./choice";
import { Meaning } from "./meaning";

type Result = Comparison & { transcript: string };

// Saaras accepts up to 30 seconds per request.
const MAX_MS = 28_000;

const styles: Record<WordResult["status"], string> = {
  ok: "text-emerald-800",
  wrong: "text-amber-800 underline decoration-wavy underline-offset-8",
  missed: "text-red-700 line-through",
};

export function Tutor() {
  const [verse, setVerse] = useState(verses[0]);
  const [script, setScript] = useState<Script>("devanagari");
  const [state, setState] = useState<"idle" | "recording" | "checking">("idle");
  const [hidden, setHidden] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const player = useRef<HTMLAudioElement>(null);

  useEffect(() => () => recorder.current?.stream.getTracks().forEach((t) => t.stop()), []);

  async function check(audio: Blob) {
    setState("checking");
    try {
      const form = new FormData();
      form.set("verse", verse.id);
      form.set("audio", audio, audio.type.includes("mp4") ? "recitation.mp4" : "recitation.webm");
      const response = await fetch("/api/check", { method: "POST", body: form });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      setResult(body);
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
    const chunks: Blob[] = [];
    const current = new MediaRecorder(stream, { audioBitsPerSecond: 64_000 });
    const timer = setTimeout(() => current.stop(), MAX_MS);
    current.ondataavailable = (e) => chunks.push(e.data);
    current.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      check(new Blob(chunks, { type: current.mimeType }));
    };
    recorder.current = current;
    current.start();
    setState("recording");
  }

  const words = result?.lines.flat() ?? [];
  const correct = words.filter((w) => w.status === "ok").length;
  const busy = state !== "idle";
  const write = (text: string) => toScript(text, script, verse.listenIn === "sa-IN");
  const lang = verse.listenIn.slice(0, 2) + { devanagari: "", roman: "-Latn", tamil: "-Taml" }[script];

  return (
    <div className="mt-8 space-y-6">
      <label className="block text-sm font-medium">
        Verse
        <select
          className="mt-1 block w-full rounded-lg border border-stone-300 bg-white p-3 text-base"
          value={verse.id}
          disabled={busy}
          onChange={(e) => {
            setVerse(verses.find((v) => v.id === e.target.value)!);
            setResult(null);
            setError("");
          }}
        >
          {verses.map((v) => (
            <option key={v.id} value={v.id}>{v.title}</option>
          ))}
        </select>
      </label>

      <Choice label="Read in" options={scripts} value={script} onChange={setScript} />

      <section lang={lang} className="rounded-2xl bg-white p-6 font-verse text-2xl leading-loose shadow-sm">
        {result
          ? result.lines.map((line, i) => (
              <p key={i}>
                {line.map((w, j) => (
                  <span key={j}>
                    <span className={styles[w.status]}>{write(w.word)}</span>
                    {w.status !== "ok" && (
                      <span lang="en" className="ml-1 font-sans text-xs text-stone-600">
                        {w.status === "missed" ? "missed" : `heard ${write(w.heard ?? "")}`}
                      </span>
                    )}{" "}
                  </span>
                ))}
              </p>
            ))
          : hidden
            ? <p lang="en" className="font-sans text-base text-stone-500">Text hidden. Recite from memory.</p>
            : verse.lines.map((line) => <p key={line}>{write(line)}</p>)}
      </section>

      <audio ref={player} controls preload="none" className="w-full" src={`/audio/${verse.id}.mp3`} aria-label="Listen to the verse" />

      <div className="flex items-center gap-4">
        <button
          className="min-h-12 rounded-full bg-orange-800 px-6 font-medium text-white disabled:opacity-50"
          disabled={state === "checking"}
          onClick={() => (state === "recording" ? recorder.current?.stop() : record())}
        >
          {state === "recording" ? "Stop and check" : state === "checking" ? "Checking…" : "Recite"}
        </button>
        <label className="flex min-h-12 items-center gap-2">
          <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} />
          Hide the text
        </label>
      </div>

      <div aria-live="polite">
        {error && <p className="text-red-700">{error}</p>}
        {result && (
          <>
            <p className="font-medium">{correct} of {words.length} words right</p>
            <p className="text-stone-600">Saaras heard: <span lang={lang} className="font-verse">{write(result.transcript.replace(/[।॥]/g, ""))}</span></p>
            {result.extra.length > 0 && <p className="text-stone-600">Extra words: {write(result.extra.join(", "))}</p>}
          </>
        )}
      </div>

      <Meaning key={verse.id} verse={verse} write={write} />
    </div>
  );
}
