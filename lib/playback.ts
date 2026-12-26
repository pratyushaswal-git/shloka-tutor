/** Start and end of each word in a recording, in seconds. */
export type Span = [start: number, end: number];

/**
 * The words being said at a moment, as first and last position, or null in a pause.
 * Words that Saaras heard as one share a span, so they light up together.
 */
export function wordsAt(spans: Span[], time: number): [first: number, last: number] | null {
  let last = -1;
  while (last + 1 < spans.length && spans[last + 1][0] <= time) last++;
  // Lit a little longer than it is said, so that the light does not flicker between words.
  if (last < 0 || time > spans[last][1] + 0.4) return null;
  let first = last;
  while (first > 0 && spans[first - 1][0] === spans[last][0]) first--;
  return [first, last];
}
