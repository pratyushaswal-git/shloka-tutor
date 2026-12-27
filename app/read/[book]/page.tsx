import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reader } from "@/app/reader";
import { findReading, readings } from "@/lib/readings";
import timings from "@/lib/timings.json";

/** Links load the whole page ahead of time, so there is nothing to show in between. */
export const instant = false;
export const generateStaticParams = () => readings.map((r) => ({ book: r.book.id }));

export async function generateMetadata({ params }: PageProps<"/read/[book]">): Promise<Metadata> {
  const reading = findReading((await params).book);
  return reading ? { title: `${reading.book.title} | Shloka Tutor`, description: `Read the ${reading.book.title}, and tap any word to hear it.` } : {};
}

export default async function Page({ params }: PageProps<"/read/[book]">) {
  const reading = findReading((await params).book);
  if (!reading) notFound();
  const all = timings as unknown as Record<string, [number, number][]>;
  const own = Object.fromEntries(reading.parts.flatMap((p) => p.verses).map((v) => [v.id, all[v.id]]));
  return <Reader key={reading.book.id} id={reading.book.id} timings={own} />;
}
