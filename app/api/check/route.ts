import { compare } from "@/lib/compare";
import { sarvam } from "@/lib/sarvam";
import { findVerse } from "@/lib/verses";

const MAX_BYTES = 4_000_000;

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const verse = findVerse(form?.get("verse"));
  const audio = form?.get("audio");
  if (!verse || !(audio instanceof File) || audio.size === 0 || audio.size > MAX_BYTES)
    return Response.json({ error: "Send a verse and a short recording" }, { status: 400 });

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
    return Response.json({ transcript, ...compare(verse.lines, transcript) });
  } catch (error) {
    console.error("Saaras failed", error);
    return Response.json({ error: "Could not check the recording" }, { status: 502 });
  }
}
