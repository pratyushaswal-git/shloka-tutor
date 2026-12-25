"use client";

import { useSyncExternalStore } from "react";
import type { Progress } from "@/lib/progress";
import type { Script } from "@/lib/script";
import { findVerse, verses, type Language } from "@/lib/verses";

/** Everything we remember, kept only on this device. */
export type Saved = { verseId: string; script: Script; language: Language; progress: Progress };

const KEY = "shloka-tutor";
const initial: Saved = { verseId: "hanuman-chalisa-1", script: "devanagari", language: "hi", progress: {} };

let current: Saved | null = null;
const listeners = new Set<() => void>();

function read(): Saved {
  if (current) return current;
  try {
    current = { ...initial, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") } as Saved;
    if (!findVerse(current.verseId)) current.verseId = verses[0].id;
  } catch {
    current = initial;
  }
  return current;
}

export function save(change: Partial<Saved>) {
  current = { ...read(), ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Private browsing or full storage: carry on without saving.
  }
  listeners.forEach((l) => l());
}

export const getSaved = read;

export const useSaved = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    read,
    () => initial,
  );
