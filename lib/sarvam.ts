import { SarvamAIClient } from "sarvamai";

/** Server only: the key must never reach the browser. */
export function sarvam() {
  const apiSubscriptionKey = process.env.SARVAM_API_KEY;
  if (!apiSubscriptionKey) throw new Error("SARVAM_API_KEY is not set");
  return new SarvamAIClient({ apiSubscriptionKey });
}
