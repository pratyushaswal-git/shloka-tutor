"use client";

import { useEffect, useRef, useState } from "react";

// Saaras and Dictate accept up to 30 seconds per request.
export const MAX_MS = 28_000;

export const pauseAudio = () => document.querySelectorAll("audio").forEach((a) => a.pause());

/** Records from the microphone, then hands over the recording. Leaving the page part throws it away. */
export function useRecorder(onRecorded: (audio: File) => void) {
  const [recording, setRecording] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const left = useRef(false);

  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      recorder.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  /** Returns false when the microphone is blocked. */
  async function start(): Promise<boolean> {
    pauseAudio();
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return false;
    }
    if (left.current) {
      stream.getTracks().forEach((t) => t.stop());
      return true;
    }
    const chunks: Blob[] = [];
    const current = new MediaRecorder(stream, { audioBitsPerSecond: 64_000 });
    const timer = setTimeout(() => current.stop(), MAX_MS);
    current.ondataavailable = (e) => chunks.push(e.data);
    current.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      if (left.current) return;
      setRecording(false);
      const type = current.mimeType;
      onRecorded(new File(chunks, type.includes("mp4") ? "recording.mp4" : "recording.webm", { type }));
    };
    recorder.current = current;
    current.start();
    setRecording(true);
    return true;
  }

  return { recording, start, stop: () => recorder.current?.stop(), left };
}
