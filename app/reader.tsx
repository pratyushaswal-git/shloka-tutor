"use client";

import { useRouter } from "next/navigation";
import { Fragment, memo, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { splitWords } from "@/lib/compare";
import type { Span } from "@/lib/playback";
import { findReading, readings } from "@/lib/readings";
import { scriptCodes, toScript, type Script } from "@/lib/script";
import type { Book, Verse } from "@/lib/verses";
import { Mode } from "./mode";
import { ReaderPanel } from "./reader-panel";
import { ReaderSettings } from "./reader-settings";
import { getSaved, save, textSizes, today, useSaved, useToday } from "./saved";
import { Select } from "./select";
import { Tour } from "./tour";
import { usePaath } from "./use-paath";
import { useWordAudio } from "./use-word-audio";
import { PlayIcon, WordSheet, type Tapped } from "./word-sheet";

const inScript = (verse: Verse, script: Script) => (text: string) => toScript(text, script, verse.listenIn === "sa-IN");
const langOf = (verse: Verse, script: Script) => `${verse.listenIn.slice(0, 2)}-${scriptCodes[script]}`;
const digits = (n: number, script: Script) => (script === "devanagari" ? n.toLocaleString("hi-IN-u-nu-deva") : String(n));

/** One verse, set as in a book. Only the tapped or spoken words differ, so the rest of the page is not drawn again. */
const VerseText = memo(function VerseText({ verse, number, script, tapped, first, last }: {
  verse: Verse;
  number?: number;
  script: Script;
  tapped?: number | null;
  /** The words being said now, from the first to the last. */
  first?: number;
  last?: number;
}) {
  const write = inScript(verse, script);
  const bar = script === "devanagari" ? ["।", "॥"] : ["|", "||"];
  const lines = verse.lines.map(splitWords);
  const starts = lines.map((_, i) => lines.slice(0, i).flat().length);
  return (
    <div id={verse.id} data-verse={verse.id} lang={langOf(verse, script)} className="scroll-mt-20 py-[0.55em]">
      {verse.speaker && <p className="text-[0.75em] text-deep">{write(verse.speaker)}</p>}
      {lines.map((words, l) => (
        <p key={l}>
          {words.map((word, w) => {
            const position = starts[l] + w;
            const on = tapped === position;
            const said = first !== undefined && position >= first && position <= last!;
            return (
              <Fragment key={w}>
                <span data-word={position} data-tapped={on || undefined} data-said={said || undefined} className={`cursor-pointer rounded-md ${on ? "bg-deep text-ground shadow-[0_0_0_0.15em_var(--deep)]" : said ? "said" : ""}`}>{write(word)}</span>{" "}
              </Fragment>
            );
          })}
          {l === lines.length - 1 ? (
            <button className="pt-0! whitespace-nowrap text-deep" aria-label={`${verse.title}: hear it and see its meaning`} data-word="all" data-tapped={tapped === null || undefined}>
              {bar[1]}{number !== undefined && <span className="text-[0.8em]">{digits(number, script)}{bar[1]}</span>}
            </button>
          ) : (
            lines.length % 2 === 0 && l === lines.length / 2 - 1 && <span aria-hidden className="text-deep">{bar[0]}</span>
          )}
        </p>
      ))}
    </div>
  );
});

/** Keeps the screen on while reading, where the phone allows it. */
function useScreenOn() {
  useEffect(() => {
    let lock: WakeLockSentinel | undefined;
    let left = false;
    const ask = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        lock = await navigator.wakeLock?.request("screen");
        if (left) lock?.release();
      } catch {
        // Low battery, or not supported: the screen dims as usual.
      }
    };
    ask();
    // The phone lets go whenever the page is hidden.
    document.addEventListener("visibilitychange", ask);
    return () => {
      left = true;
      document.removeEventListener("visibilitychange", ask);
      lock?.release();
    };
  }, []);
}

export function Reader({ id, timings }: { id: Book["id"]; timings: Record<string, Span[]> }) {
  const { book, parts, sources } = findReading(id)!;
  const { script, textSize, dark, reading } = useSaved();
  const router = useRouter();
  const audio = useWordAudio();
  const [tapped, setTapped] = useState<Tapped | null>(null);
  const [settings, setSettings] = useState(false);
  const [moving, setMoving] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const text = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const openedAt = useRef(0);
  const lastY = useRef(0);
  const all = parts.flatMap((p) => p.verses);
  const paath = usePaath(book.title, all, timings);
  const { spoken } = paath;
  const own = reading[id] ?? { days: [] };
  const day = useToday();
  const done = own.days.includes(day);
  const place = !moving && own.place?.day === day ? all.find((v) => v.id === own.place!.verseId) : undefined;

  useScreenOn();

  function close() {
    audio.stop();
    setTapped(null);
  }

  // Remember the verse being read, once the reader is past the first few.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const verses = findReading(id)!.parts.flatMap((p) => p.verses);
          const at = (target as HTMLElement).dataset.verse!;
          if (!isIntersecting || verses.findIndex((v) => v.id === at) < 3) continue;
          setMoving(true);
          const before = getSaved().reading;
          save({ reading: { ...before, [id]: { days: before[id]?.days ?? [], place: { verseId: at, day: today() } } } });
        }
      },
      // The line across the screen, a third of the way down, where people read.
      { rootMargin: "-33% 0px -66% 0px" },
    );
    text.current!.querySelectorAll("[data-verse]").forEach((v) => seen.observe(v));
    return () => seen.disconnect();
  }, [id]);

  const { stop } = audio;
  const stopSound = useRef(stop);
  useEffect(() => {
    stopSound.current = stop;
  });
  const following = useRef(true);
  // Reading on puts the help away, and hides the bar until the reader scrolls back.
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 6) {
        setBarHidden(y > lastY.current && y > 120);
        // Not when it is the voice that moves the page.
        const byVoice = following.current && document.querySelector("[data-said]");
        if (y > lastY.current && !byVoice) setSettings(false);
        lastY.current = y;
      }
      if (Math.abs(y - openedAt.current) > 90) {
        openedAt.current = Infinity;
        stopSound.current();
        setTapped(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!tapped) return;
    // The sheet may have moved the page a little to keep the word in view.
    openedAt.current = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (tapped.position === null) document.querySelector<HTMLElement>("button[data-tapped]")?.focus({ preventScroll: true });
      stopSound.current();
      setTapped(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tapped]);

  // The page follows the voice, but only while the reader does too: once they scroll away, it leaves them alone.
  useEffect(() => {
    if (!spoken?.words) return;
    const word = document.querySelector("[data-said]");
    if (!word) return;
    const { top, bottom } = word.getBoundingClientRect();
    const height = window.innerHeight;
    if (following.current && (top < height * 0.12 || bottom > height * 0.62)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: top - height * 0.3, behavior: calm ? "instant" : "smooth" });
    }
  }, [spoken]);
  useEffect(() => {
    // Moved by hand: once the page is still, follow again only if the spoken word is on the screen.
    let still: ReturnType<typeof setTimeout>;
    const wait = () => {
      if (following.current) return;
      clearTimeout(still);
      still = setTimeout(() => {
        const at = document.querySelector("[data-said]")?.getBoundingClientRect();
        if (at) following.current = at.bottom > 0 && at.top < window.innerHeight;
        else wait();
      }, 500);
    };
    const byHand = () => {
      following.current = false;
      wait();
    };
    const events = ["wheel", "touchmove", "keyup", "pointerup"] as const;
    events.forEach((e) => window.addEventListener(e, byHand, { passive: true }));
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      clearTimeout(still);
      events.forEach((e) => window.removeEventListener(e, byHand));
      window.removeEventListener("scroll", wait);
    };
  }, []);

  /** The first verse that starts below the bar, or below the top of the screen where there is no bar. */
  const firstSeen = () => {
    const bar = Math.max(header.current!.getBoundingClientRect().bottom - 8, 0);
    return [...text.current!.querySelectorAll<HTMLElement>("[data-verse]")].find((v) => v.getBoundingClientRect().top >= bar);
  };

  // Bigger text or longer letters push the page down, so put the verse being read back where it was.
  const held = useRef<{ verse: HTMLElement; top: number } | null>(null);
  function holdPlace() {
    const verse = window.scrollY > 0 ? firstSeen() : undefined;
    held.current = verse ? { verse, top: verse.getBoundingClientRect().top } : null;
  }
  useLayoutEffect(() => {
    const from = held.current;
    if (!from) return;
    held.current = null;
    const putBack = () => {
      window.scrollBy({ top: from.verse.getBoundingClientRect().top - from.top, behavior: "instant" });
      lastY.current = window.scrollY;
    };
    putBack();
    // New letters may bring a new font, which arrives a moment later. By then the reader may have moved on.
    const y = window.scrollY;
    document.fonts.ready.then(() => requestAnimationFrame(() => Math.abs(window.scrollY - y) < 2 && putBack()));
  }, [textSize, script]);

  function playOrPause() {
    if (paath.playing) return paath.pause();
    close();
    setSettings(false);
    following.current = true;
    if (spoken) return paath.resume();
    const from = firstSeen()?.dataset.verse;
    paath.playFrom(Math.max(all.findIndex((v) => v.id === from), 0));
  }

  function tap(e: MouseEvent) {
    const word = (e.target as HTMLElement).closest<HTMLElement>("[data-word]");
    const verse = all.find((v) => v.id === word?.closest<HTMLElement>("[data-verse]")?.dataset.verse);
    if (!word || !verse) return close();
    // A hard word in the middle of the recitation: wait, and go on when the reader is ready.
    paath.pause();
    const position = word.dataset.word === "all" ? null : Number(word.dataset.word);
    setSettings(false);
    setTapped({ verse, position });
    if (position === null) audio.play(verse.id, "verse");
    else audio.play(verse.id, "word", timings[verse.id][position]);
  }

  function finish() {
    save({ reading: { ...getSaved().reading, [id]: { days: [...new Set([...own.days, today()])] } } });
  }

  return (
    <div data-book={id} data-dark={dark || undefined} className="min-h-dvh bg-ground text-ink lg:grid lg:grid-cols-[26rem_1fr]">
      <Tour />
      <ReaderPanel
        book={book}
        original={parts.find((p) => p.verses.some((v) => book.verses.includes(v)))!.original}
        dark={dark}
        spoken={spoken ? all[spoken.index] : undefined}
        playing={paath.playing}
        failed={paath.failed}
        place={place}
        onPlay={playOrPause}
        onStop={paath.stop}
        onBook={(to) => router.push(`/read/${to}`)}
        beforeChange={holdPlace}
      />
      <header ref={header} className={`sticky top-0 z-10 border-b border-deep/10 bg-ground lg:hidden transition-transform duration-200 ${barHidden && !settings ? "-translate-y-full focus-within:translate-y-0" : ""}`}>
        <div className="mx-auto max-w-md px-4 pt-4">
          <div className="flex items-center justify-between gap-2 pb-2">
            <button
              aria-label={paath.playing ? "Pause" : "Play the whole text from here"}
              className="flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-deep/8 px-4 font-medium"
              onClick={playOrPause}
            >
              <PlayIcon on={paath.playing} /><span className="max-[359px]:hidden">{paath.playing ? "Pause" : "Play"}</span>
            </button>
            <button
              aria-expanded={settings}
              aria-label="Text size, letters and page"
              className={`mr-auto grid size-12 shrink-0 place-items-center rounded-full pt-0! text-xl font-semibold ${settings ? "bg-deep text-ground" : "bg-deep/8"}`}
              onClick={() => {
                close();
                setSettings(!settings);
              }}
            >
              Aa
            </button>
            <Mode mode="read" book={id} />
          </div>
        </div>
        {/* Over the text: pushing the page down would count as scrolling, which closes this. */}
        {settings && (
          <div className="absolute inset-x-0 top-full bg-ground shadow-[0_1rem_1.5rem_rgb(0_0_0/0.18)]" onClickCapture={holdPlace} onChangeCapture={holdPlace}>
            <div className="mx-auto max-w-2xl px-4 pt-1"><ReaderSettings /></div>
          </div>
        )}
      </header>

      <main className={`mx-auto w-full max-w-3xl px-4 pt-3 ${tapped ? "pb-[60dvh]" : spoken ? "pb-36" : "pb-16"}`} onClick={() => settings && setSettings(false)}>
        <h1 className="sr-only">{book.title}</h1>
        <div className="mx-auto flex max-w-sm lg:hidden">
          <Select label="Text" options={readings.map((r) => ({ id: r.book.id, label: r.book.title }))} value={id} onChange={(to) => router.push(`/read/${to}`)} />
        </div>
        {place && (
          <a href={`#${place.id}`} className="mx-auto mt-3 flex min-h-12 w-fit lg:hidden items-center rounded-full border-2 border-deep px-5 pt-[0.2em] font-medium text-deep">
            Continue from {place.title}
          </a>
        )}
        <div ref={text} onClick={tap} className="text-center font-verse leading-[1.85] text-balance wrap-anywhere [overflow-anchor:none]" style={{ fontSize: `${textSizes[textSize]}rem` }}>
          {parts.map((part) => (
            <section key={part.title} aria-label={part.title}>
              <h2 className="pt-[1.6em] pb-[0.5em] leading-tight text-deep">
                <span lang="hi" className="block text-[min(1.6em,2.5rem)]">{part.original}</span>
                <span className="mt-2 block font-sans text-base">{part.title}</span>
              </h2>
              {part.verses.map((v) => {
                // Dohas stand outside the count of forty chaupais.
                const number = /doha|gayatri/.test(v.id) ? undefined : Number(v.id.match(/\d+$/)![0]);
                return (
                  <VerseText
                    key={v.id}
                    verse={v}
                    number={part.verses.length > 1 ? number : undefined}
                    script={script}
                    tapped={tapped?.verse === v ? tapped.position : undefined}
                    first={spoken && all[spoken.index] === v ? spoken.words?.[0] : undefined}
                    last={spoken && all[spoken.index] === v ? spoken.words?.[1] : undefined}
                  />
                );
              })}
            </section>
          ))}
        </div>

        <div className="mt-14 text-center">
          {done ? (
            <p role="status" className="text-xl font-medium text-deep">
              Paath complete
              <span className="block text-base font-normal text-ink/80">Read on {own.days.length} {own.days.length === 1 ? "day" : "days"}</span>
            </p>
          ) : (
            <button className="min-h-14 rounded-full bg-deep px-7 text-lg font-semibold text-ground" onClick={finish}>Mark today’s paath complete</button>
          )}
          {sources.map((s) => (
            <p key={s.url} className="mt-6 text-sm text-ink/75">
              Text from <a className="underline" href={s.url}>{s.name}</a>, {s.licence}
            </p>
          ))}
          {id === "aditya" && <p className="mt-2 text-sm text-ink/75">The voice reads the Gayatri mantra plainly, without Vedic chanting tones.</p>}
        </div>
      </main>

      {spoken && !tapped && (
        <div className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 mx-auto max-w-sm rounded-3xl border border-deep/15 bg-card lg:hidden p-2 text-ink shadow-[0_0.25rem_1.5rem_rgb(0_0_0/0.25)]">
          <div className="flex items-center gap-3">
            <button className="flex min-h-12 items-center gap-2 rounded-full bg-deep px-5 font-medium text-ground" onClick={playOrPause}>
              <PlayIcon on={paath.playing} />{paath.playing ? "Pause" : "Continue"}
            </button>
            <p className="min-w-0 flex-1 truncate">{all[spoken.index].title}</p>
            <button aria-label="Stop playing" className="grid size-12 shrink-0 place-items-center pt-0! text-3xl leading-none" onClick={paath.stop}>×</button>
          </div>
          {paath.failed && <p role="alert" className="px-3 pt-2 pb-1 font-medium text-missed">The sound could not play. Check your connection, then tap Continue.</p>}
        </div>
      )}

      {tapped && (
        <WordSheet
          tapped={tapped}
          span={tapped.position === null ? undefined : timings[tapped.verse.id][tapped.position]}
          audio={audio}
          write={inScript(tapped.verse, script)}
          lang={langOf(tapped.verse, script)}
          learnable={book.verses.includes(tapped.verse)}
          onClose={close}
        />
      )}
    </div>
  );
}
