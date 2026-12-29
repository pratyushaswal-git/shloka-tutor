"use client";

import { useEffect, useRef, useState } from "react";
import { findLanguage, type LanguageId } from "@/lib/languages";
import type { Verse } from "@/lib/verses";
import { MAX_MS, pauseAudio, useRecorder } from "./use-recorder";

type Reply = { question: string; answer: { text: string; english: string; speech: string | null } | null };

export function Ask(props: {
  verse: Verse;
  language: LanguageId;
  /** True while a recitation is being recorded or checked. */
  disabled: boolean;
  onBusy: (busy: boolean) => void;
}) {
  const { verse, language, onBusy } = props;
  const [thinking, setThinking] = useState(false);
  const [reply, setReply] = useState<(Reply & { language: LanguageId }) | null>(null);
  const [error, setError] = useState("");
  const player = useRef<HTMLAudioElement>(null);
  const replyBox = useRef<HTMLDivElement>(null);
  const { recording, start, stop, left } = useRecorder(send);

  // The bar at the bottom would otherwise cover the answer.
  useEffect(() => {
    if (reply) replyBox.current?.scrollIntoView({ block: "nearest" });
  }, [reply]);

  async function send(audio: File) {
    setThinking(true);
    try {
      const form = new FormData();
      form.set("verse", verse.id);
      form.set("language", language);
      form.set("audio", audio);
      const response = await fetch("/api/ask", { method: "POST", body: form });
      const body = await response.json();
      if (left.current) return;
      if (response.ok) setReply({ ...body, language });
      else setError(body.error);
    } catch {
      setError("Your question could not be sent. Check your connection and ask again.");
    }
    setThinking(false);
    onBusy(false);
  }

  async function ask() {
    setError("");
    setReply(null);
    onBusy(true);
    if (await start()) return;
    setError("Allow the microphone to ask a question.");
    onBusy(false);
  }

  function replay() {
    pauseAudio();
    player.current!.currentTime = 0;
    player.current!.play().catch(() => setError("The answer could not play. You can still read it."));
  }

  const button = "relative flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-deep px-5 font-medium transition active:scale-[0.98] disabled:opacity-60";
  return (
    <section aria-label="Ask about this verse" className="space-y-4 rounded-3xl bg-white p-5">
      <div>
        <h3 className="text-lg font-medium">Ask about this verse</h3>
        <p className="text-ink/80">Say your question in {findLanguage(language)!.english}. For example, ask what a word means.</p>
      </div>
      {recording ? (
        <button className={`${button} bg-deep text-white`} onClick={stop}>
          <span aria-hidden className="absolute inset-0 origin-left bg-black/30" style={{ animation: `time-left ${MAX_MS}ms linear both` }} />
          <span aria-hidden className="animate-listening relative -mt-[0.15em] size-2.5 rounded-full bg-white" style={{ animation: "listening 1.2s ease-in-out infinite" }} />
          <span className="relative">Stop and get the answer</span>
        </button>
      ) : (
        <button className={`${button} bg-white text-deep hover:bg-deep/8`} disabled={thinking || props.disabled} onClick={ask}>
          {thinking ? (
            <span className="animate-listening" style={{ animation: "listening 1.2s ease-in-out infinite" }}>Finding the answer…</span>
          ) : reply ? "Ask another question" : "Ask with your voice"}
        </button>
      )}
      <div ref={replyBox} aria-live="polite" className="scroll-mb-32 space-y-3 empty:-mt-4">
        {error && <p className="font-medium text-missed">{error}</p>}
        {reply && <p className="text-ink/80">You asked: {reply.question}</p>}
        {reply && !reply.answer && (
          <p>The meaning we have for this verse does not answer that. Try asking about a word or a line in it.</p>
        )}
        {reply?.answer && (
          <>
            <p lang={reply.language === "od" ? "or" : reply.language} className="text-xl leading-relaxed">{reply.answer.text}</p>
            {reply.language !== "en" && <p className="text-ink/80">In English: {reply.answer.english}</p>}
            {reply.answer.speech && (
              <>
                {/* Some phones do not let it start by itself, so there is a button too. */}
                <audio ref={player} autoPlay src={`data:audio/mpeg;base64,${reply.answer.speech}`} />
                <button className="min-h-11 rounded-full bg-deep/8 px-5 font-medium text-deep" onClick={replay}>Hear the answer</button>
              </>
            )}
            <p className="text-sm text-ink/75">Answered by AI (Sarvam 105B), using only the meaning of this verse. It can make mistakes.</p>
          </>
        )}
      </div>
    </section>
  );
}
