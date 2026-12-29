"use client";

import { useSyncExternalStore } from "react";
import type { Progress } from "@/lib/progress";
import { findLanguage, type LanguageId } from "@/lib/languages";
import { scripts, type Script } from "@/lib/script";
import { findVerse, type Book } from "@/lib/verses";

/** Everything we remember, kept only on this device. */
export type Saved = {
  verseId: string;
  script: Script;
  language: LanguageId;
  progress: Progress;
  /** Reading mode: text size as a position in `textSizes`, the dark page, and each text's place and days read. */
  textSize: number;
  dark: boolean;
  /** Whether the first-visit slides have been seen. */
  toured: boolean;
  reading: Partial<Record<Book["id"], { place?: { verseId: string; day: string }; days: string[] }>>;
};

export const textSizes = [1.25, 1.5, 1.75, 2.125, 2.5];

const KEY = "shloka-tutor";
const initial: Saved = {
  verseId: "hanuman-chalisa-1", script: "devanagari", language: "hi", progress: {}, textSize: 1, dark: false, reading: {},
  // The server cannot know, so it leaves the slides out.
  toured: true,
};

let current: Saved | null = null;
const listeners = new Set<() => void>();

function read(): Saved {
  if (current) return current;
  try {
    const stored = localStorage.getItem(KEY);
    // Anyone with something saved was here before the slides were made.
    current = { ...initial, toured: stored !== null, ...JSON.parse(stored ?? "{}") } as Saved;
    if (!findVerse(current.verseId)) current.verseId = initial.verseId;
    if (!findLanguage(current.language)) current.language = initial.language;
    if (!textSizes[current.textSize]) current.textSize = initial.textSize;
    if (!scripts.some((s) => s.id === current!.script)) current.script = initial.script;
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

/** The date where the reader is, such as 2026-12-27. */
export const today = () => new Date().toLocaleDateString("en-CA");

/** Today's date, or "" on the server, which cannot know where the reader is. Checked again when the page is reopened. */
export const useToday = () =>
  useSyncExternalStore(
    (changed) => {
      document.addEventListener("visibilitychange", changed);
      return () => document.removeEventListener("visibilitychange", changed);
    },
    today,
    () => "",
  );

const languageOf: Partial<Record<Script, LanguageId>> = {
  bengali: "bn", gujarati: "gu", gurmukhi: "pa", kannada: "kn", malayalam: "ml", odia: "od", tamil: "ta", telugu: "te",
};

/** Someone who picks Telugu letters most likely wants Telugu meanings too. They can still change either. */
export function readIn(script: Script) {
  const own = languageOf[script];
  save(own ? { script, language: own } : { script });
}

export const useSaved = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    read,
    () => initial,
  );
