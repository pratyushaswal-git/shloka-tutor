import { SarvamAIError } from "sarvamai";
import { answer, canAsk, hear, inLanguage, speak } from "@/lib/ask";
import { findLanguage } from "@/lib/languages";
import { createLimiter } from "@/lib/limit";
import { findVerse } from "@/lib/verses";

const MAX_BYTES = 1_500_000;
// Each question costs about ₹1.
const perPerson = createLimiter(10, 10 * 60_000);
const perServer = createLimiter(200, 24 * 60 * 60_000);

const problem = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES + 10_000)
    return problem("That recording is too long", 413);

  const form = await request.formData().catch(() => null);
  const verse = findVerse(form?.get("verse"));
  const language = findLanguage(form?.get("language"));
  const audio = form?.get("audio");
  if (!verse || !canAsk(verse) || !language || !(audio instanceof File) || audio.size === 0 || audio.size > MAX_BYTES)
    return problem("Send a verse, a language and a short recording", 400);

  // Vercel overwrites this with the real address, to prevent spoofing.
  const person = request.headers.get("x-real-ip") ?? "local";
  if (!perPerson(person) || !perServer("all"))
    return problem("Too many questions for now. Take a short break and ask again.", 429);

  try {
    const file = {
      data: Buffer.from(await audio.arrayBuffer()),
      filename: audio.name,
      contentType: audio.type.split(";")[0],
    };
    const question = await hear(file, language.id).catch((error) => {
      // Dictate answers 400 when a recording holds no readable sound.
      if (error instanceof SarvamAIError && error.statusCode === 400) return "";
      throw error;
    });
    // A hum or a cough can come back as a letter or two.
    if (question.replace(/[^\p{L}\p{M}]/gu, "").length < 4) return problem("We couldn’t hear a question. Move closer to the microphone and ask again.", 422);
    if (question.length > 400) return problem("Ask one short question at a time.", 422);

    const english = await answer(verse, question);
    if (!english) return Response.json({ question, answer: null });

    const text = await inLanguage(english, language.id);
    // Without a voice, the written answer is still worth showing.
    const speech = await speak(text, language.id).catch((error) => {
      console.error("Bulbul failed", error);
      return null;
    });
    return Response.json({ question, answer: { text, english, speech } });
  } catch (error) {
    console.error("Ask failed", error);
    return problem("Could not answer just now. Please ask again.", 502);
  }
}
