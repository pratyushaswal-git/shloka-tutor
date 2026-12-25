import { compare } from "@/lib/compare";
import { createLimiter } from "@/lib/limit";
import { sarvam } from "@/lib/sarvam";
import { findVerse } from "@/lib/verses";

// 28 seconds of browser audio is well under this.
const MAX_BYTES = 1_500_000;
const perPerson = createLimiter(20, 10 * 60_000);
const perServer = createLimiter(600, 24 * 60 * 60_000);

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES + 10_000)
    return Response.json({ error: "That recording is too long" }, { status: 413 });

  const form = await request.formData().catch(() => null);
  const verse = findVerse(form?.get("verse"));
  const audio = form?.get("audio");
  if (!verse || !(audio instanceof File) || audio.size === 0 || audio.size > MAX_BYTES)
    return Response.json({ error: "Send a verse and a short recording" }, { status: 400 });

  // Vercel overwrites this with the real address, to prevent spoofing.
  const person = request.headers.get("x-real-ip") ?? "local";
  if (!perPerson(person) || !perServer("all"))
    return Response.json({ error: "Too many tries for now. Take a short break and try again." }, { status: 429 });

  try {
    const { transcript } = await sarvam().speechToText.transcribe({
      file: {
        data: Buffer.from(await audio.arrayBuffer()),
        filename: audio.name,
        contentType: audio.type.split(";")[0],
      },
      model: "saaras:v4",
      // Verbatim, and no `keyterms`: hinting the verse could hide real mistakes.
      mode: "verbatim",
      language_code: verse.listenIn,
    });
    const result = compare(verse.lines, transcript);
    // Saaras can return a stray word for silence, so an empty transcript is not the only sign.
    if (!result.lines.flat().some((w) => w.status === "ok"))
      return Response.json(
        { error: "We couldn’t hear this verse. Move closer to the microphone and try again." },
        { status: 422 },
      );
    return Response.json({ transcript, ...result });
  } catch (error) {
    console.error("Saaras failed", error);
    return Response.json({ error: "Could not check the recording" }, { status: 502 });
  }
}
