import Link from "next/link";
import { findReading } from "@/lib/readings";
import type { Book } from "@/lib/verses";

/** Switches between learning a text and reading it. */
export function Mode({ mode, book, panel }: { mode: "learn" | "read"; book: Book["id"]; panel?: boolean }) {
  // A text without a reading yet opens the first one.
  const pages = [
    { id: "learn", label: "Learn", href: "/" },
    { id: "read", label: "Read", href: `/read/${findReading(book) ? book : "chalisa"}` },
  ];
  return (
    <nav aria-label="Mode" className={`flex shrink-0 rounded-full p-1 ${panel ? "bg-black/20" : "bg-deep/8"}`}>
      {pages.map((p) => (
        <Link
          key={p.id}
          href={p.href}
          prefetch
          aria-current={p.id === mode ? "page" : undefined}
          className={`flex min-h-10 items-center rounded-full px-4 pt-[0.2em] font-medium ${p.id === mode ? (panel ? "bg-white text-deep" : "bg-deep text-ground") : ""}`}
        >
          {p.label}
        </Link>
      ))}
    </nav>
  );
}
