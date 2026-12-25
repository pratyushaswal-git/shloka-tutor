export type WordResult = {
  word: string;
  status: "ok" | "wrong" | "missed";
  heard?: string;
};
export type Comparison = { lines: WordResult[][]; extra: string[] };

/**
 * Reduce a Devanagari word to a rough sound key, so spelling choices made by the
 * transcriber (गुन/गुण, तिहुँ/तिहू, सङ्गो/संगो) do not count as mistakes.
 * This also hides vowel length and sibilants: we check words, not pronunciation.
 */
export function soundKey(word: string): string {
  return word
    .normalize("NFC")
    .replace(/[ङञ]्/g, "ं")
    .replace(/[नम]्(?=[क-म])/g, "ं")
    .replace(/[ऽःंँ़्]/g, "")
    .replace(/ण/g, "न")
    .replace(/[शष]/g, "स")
    .replace(/ी/g, "ि")
    .replace(/ू/g, "ु")
    .replace(/ई/g, "इ")
    .replace(/ऊ/g, "उ")
    .replace(/[^\u0900-\u097F]/g, "");
}

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length];
}

export function sameWord(expected: string, heard: string): boolean {
  const a = soundKey(expected);
  const b = soundKey(heard);
  if (a === b) return true;
  // Saaras sometimes adds a stray final consonant (उजागर → उजागरत).
  if (a.length >= 4 && b.length === a.length + 1 && b.startsWith(a)) return true;
  // One slip is tolerated only in long compound words.
  return a.length >= 9 && distance(a, b) <= 1;
}

const splitWords = (text: string) =>
  text.replace(/[^\u0900-\u097F\s]|[।॥]/g, " ").split(/\s+/).filter(Boolean);

type Step = { cost: number; used: number; took: number; same: boolean };

/** Line up what was heard with the verse, and mark each word of the verse. */
export function compare(lines: string[], transcript: string): Comparison {
  const byLine = lines.map(splitWords);
  const want = byLine.flat();
  const heard = splitWords(transcript);

  // best[i][j] is the cheapest way to line up want[i..] with heard[j..].
  const best: Step[][] = Array.from({ length: want.length + 1 }, () => []);
  for (let i = want.length; i >= 0; i--) {
    for (let j = heard.length; j >= 0; j--) {
      const options: Step[] = [];
      const add = (cost: number, used: number, took: number, same = false) =>
        options.push({ cost: cost + best[i + used][j + took].cost, used, took, same });

      if (i === want.length && j === heard.length) {
        best[i][j] = { cost: 0, used: 0, took: 0, same: false };
        continue;
      }
      if (i < want.length && j < heard.length) {
        if (sameWord(want[i], heard[j])) add(0, 1, 1, true);
        else add(1.5, 1, 1);
      }
      // Sanskrit words may be joined or split differently in the transcript.
      for (const n of [2, 3]) {
        if (i < want.length && j + n <= heard.length && sameWord(want[i], heard.slice(j, j + n).join("")))
          add(0, 1, n, true);
        if (j < heard.length && i + n <= want.length && sameWord(want.slice(i, i + n).join(""), heard[j]))
          add(0, n, 1, true);
      }
      if (i < want.length) add(1, 1, 0);
      if (j < heard.length) add(1, 0, 1);
      best[i][j] = options.reduce((a, b) => (b.cost < a.cost ? b : a));
    }
  }

  const results: WordResult[] = [];
  const extra: string[] = [];
  let i = 0;
  let j = 0;
  while (i < want.length || j < heard.length) {
    const { used, took, same } = best[i][j];
    if (used === 0) extra.push(heard[j]);
    else if (same) for (const word of want.slice(i, i + used)) results.push({ word, status: "ok" });
    else if (took === 0) results.push({ word: want[i], status: "missed" });
    else results.push({ word: want[i], status: "wrong", heard: heard[j] });
    i += used;
    j += took;
  }

  let start = 0;
  return {
    lines: byLine.map((words) => results.slice(start, (start += words.length))),
    extra,
  };
}
