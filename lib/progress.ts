export const steps = [
  { id: "read", label: "Read along" },
  { id: "gaps", label: "Fill the gaps" },
  { id: "memory", label: "From memory" },
] as const;

export type Step = (typeof steps)[number]["id"];

/** `done` counts the steps finished; `weak` holds the positions of words still to practise. */
export type VerseProgress = { done: number; weak: number[] };
export type Progress = Record<string, VerseProgress>;

export const LEARNT = steps.length;
const fresh: VerseProgress = { done: 0, weak: [] };
const numberOf = (step: Step) => steps.findIndex((s) => s.id === step) + 1;

export const progressOf = (progress: Progress, id: string) => progress[id] ?? fresh;

export type VerseState = "new" | "started" | "practise" | "learnt";

export function stateOf({ done, weak }: VerseProgress): VerseState {
  if (weak.length > 0) return "practise";
  return done === LEARNT ? "learnt" : done > 0 ? "started" : "new";
}

/** The first step not finished yet, or the last one. */
export const nextStep = ({ done }: VerseProgress): Step => steps[Math.min(done, LEARNT - 1)].id;

/** Positions of the words to hide. Words missed before are always among the gaps. */
export function hiddenWords(step: Step, count: number, weak: number[]): Set<number> {
  const all = Array.from({ length: count }, (_, i) => i);
  if (step === "read") return new Set();
  if (step === "memory") return new Set(all);
  return new Set(all.filter((i) => i % 2 === 1 || weak.includes(i)));
}

/** A step is finished when every word is right. A missed word stays until it is said right while hidden. */
export function afterRecital(before: VerseProgress, step: Step, count: number, missed: number[]): VerseProgress {
  const hidden = hiddenWords(step, count, before.weak);
  const stillWeak = before.weak.filter((i) => !hidden.has(i));
  return {
    done: missed.length === 0 ? Math.max(before.done, numberOf(step)) : before.done,
    weak: [...new Set([...stillWeak, ...missed])].sort((a, b) => a - b),
  };
}
