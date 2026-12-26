"use client";

import { useEffect, useRef, useState } from "react";

const SLOW = 0.6;

type Playing = "word" | "slow" | "verse" | null;

/** Plays one word out of the recording of its verse, or the whole verse. */
export function useWordAudio() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const frame = useRef(0);
  const [playing, setPlaying] = useState<Playing>(null);
  const [failed, setFailed] = useState(false);

  function stop() {
    cancelAnimationFrame(frame.current);
    audio.current?.pause();
    setPlaying(null);
  }

  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    audio.current?.pause();
  }, []);

  function play(verseId: string, what: Exclude<Playing, null>, span?: [start: number, end: number]) {
    stop();
    setFailed(false);
    const player = (audio.current ??= new Audio());
    const src = `/audio/${verseId}.mp3`;
    const [start, end] = what === "verse" || !span ? [0, Infinity] : span;
    if (!player.src.endsWith(src)) player.src = src;
    player.defaultPlaybackRate = player.playbackRate = what === "slow" ? SLOW : 1;
    player.onended = stop;
    // A new recording has no length yet, so it cannot jump to the word until that is known.
    if (player.readyState > 0) player.currentTime = start;
    else player.onloadedmetadata = () => (player.currentTime = start);

    const watch = () => {
      if (player.currentTime >= end) return stop();
      frame.current = requestAnimationFrame(watch);
    };
    setPlaying(what);
    // Started straight from the tap, because phones refuse sound that starts later.
    player.play().then(watch, (error: Error) => {
      // A second tap stops the first word, which is not a failure.
      if (error.name === "AbortError") return;
      setPlaying(null);
      setFailed(true);
    });
  }

  return { play, stop, playing, failed };
}
