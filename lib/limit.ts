type Window = { count: number; resetAt: number };

/**
 * Allow `max` uses per key in each `windowMs`.
 * Counts live in memory, so each server instance has its own. This slows down
 * casual overuse; the hard stop is a rate limit at the host.
 */
export function createLimiter(max: number, windowMs: number) {
  const windows = new Map<string, Window>();
  return (key: string, now = Date.now()): boolean => {
    for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
    const current = windows.get(key) ?? { count: 0, resetAt: now + windowMs };
    if (current.count >= max) return false;
    current.count++;
    windows.set(key, current);
    return true;
  };
}
