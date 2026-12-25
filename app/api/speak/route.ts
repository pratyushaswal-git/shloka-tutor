import { sarvam } from "@/lib/sarvam";
import { findVerse } from "@/lib/verses";

export async function GET(request: Request) {
  const verse = findVerse(new URL(request.url).searchParams.get("verse"));
  if (!verse) return Response.json({ error: "Unknown verse" }, { status: 404 });

  try {
    const { audios } = await sarvam().textToSpeech.convert({
      text: verse.lines.join("। ") + "॥",
      language_code: "hi-IN",
      model: "bulbul:v3",
      pace: 0.85,
      output_audio_codec: "mp3",
    });
    return new Response(Buffer.from(audios[0], "base64"), {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=86400" },
    });
  } catch (error) {
    console.error("Bulbul failed", error);
    return Response.json({ error: "Could not read the verse aloud" }, { status: 502 });
  }
}
