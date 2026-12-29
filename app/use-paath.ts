"use client";

import { useEffect, useRef, useState } from "react";
import { wordsAt, type Span } from "@/lib/playback";
import type { Verse } from "@/lib/verses";

/** The recordings end with the last word, so the voice takes a breath before the next verse. */
const BREATH = 700;

export type Spoken = { index: number; words: [first: number, last: number] | null };

const source = (verse: Verse) => `/audio/${verse.id}.mp3`;

/** Recites a whole text, verse after verse, and says which word is being spoken. */
export function usePaath(title: string, verses: Verse[], timings: Record<string, Span[]>) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const breath = useRef<ReturnType<typeof setTimeout>>(undefined);
  const frame = useRef(0);
  /** The next recording, fetched early so that a slow connection does not break the recitation. */
  const ahead = useRef<{ id: string; url?: string } | null>(null);
  const [spoken, setSpoken] = useState<Spoken | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function silence() {
    clearTimeout(breath.current);
    cancelAnimationFrame(frame.current);
    audio.current?.pause();
    setPlaying(false);
  }

  function forget() {
    if (ahead.current?.url) URL.revokeObjectURL(ahead.current.url);
    ahead.current = null;
  }

  useEffect(() => () => {
    clearTimeout(breath.current);
    cancelAnimationFrame(frame.current);
    audio.current?.pause();
    if (ahead.current?.url) URL.revokeObjectURL(ahead.current.url);
    ahead.current = null;
  }, []);

  function fetchAhead(verse: Verse | undefined) {
    if (!verse) return;
    const wanted: { id: string; url?: string } = { id: verse.id };
    ahead.current = wanted;
    fetch(source(verse))
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((blob) => {
        if (ahead.current === wanted) wanted.url = URL.createObjectURL(blob);
      })
      // The player asks for it again itself, and says so if that fails too.
      .catch(() => {});
  }

  function begin(player: HTMLAudioElement) {
    setFailed(false);
    setPlaying(true);
    player.play().catch((error: Error) => {
      // A pause just after a start is not a failure.
      if (error.name === "AbortError") return;
      setPlaying(false);
      setFailed(true);
    });
  }

  function playFrom(index: number) {
    silence();
    const verse = verses[index];
    const spans = timings[verse.id];
    // Phones let one player go on by itself once a tap has started it, so the same one is kept throughout.
    const player = (audio.current ??= new Audio());
    const ready = ahead.current?.id === verse.id ? ahead.current.url : undefined;
    if (!ready) forget();
    ahead.current = null;
    player.src = ready ?? source(verse);

    let shown = "";
    const show = (words: Spoken["words"]) => {
      if (String(words) === shown) return;
      shown = String(words);
      setSpoken({ index, words });
    };
    setSpoken({ index, words: null });
    const follow = () => {
      show(wordsAt(spans, player.currentTime));
      frame.current = requestAnimationFrame(follow);
    };
    // Headphones and the lock screen can pause it too, so the page listens to the player itself.
    player.onplay = () => {
      setPlaying(true);
      cancelAnimationFrame(frame.current);
      follow();
    };
    player.onpause = () => {
      cancelAnimationFrame(frame.current);
      if (!player.ended) setPlaying(false);
    };
    player.onended = () => {
      cancelAnimationFrame(frame.current);
      if (ready) URL.revokeObjectURL(ready);
      show(null);
      if (index + 1 === verses.length) return stop();
      // Phones stop a silent page once the screen is off, so there it goes straight on.
      if (document.hidden) playFrom(index + 1);
      else breath.current = setTimeout(() => playFrom(index + 1), BREATH);
    };
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: verse.title, artist: title });
    begin(player);
    fetchAhead(verses[index + 1]);
  }

  /** Goes on from the word where it stopped. */
  function resume() {
    const player = audio.current;
    if (!player || !spoken) return;
    // Stopped in the breath between two verses, or by a lost connection.
    if (player.ended) playFrom(Math.min(spoken.index + 1, verses.length - 1));
    else if (player.error) playFrom(spoken.index);
    else begin(player);
  }

  function stop() {
    silence();
    setSpoken(null);
    setFailed(false);
  }

  return { playFrom, resume, pause: silence, stop, spoken, playing, failed };
}
