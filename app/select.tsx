"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

const ROW = 48;

/** For choices too many to show side by side. The list opens above everything else, so no panel can cut it off. */
export function Select<T extends string>(props: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** On the coloured panel. */
  panel?: boolean;
}) {
  const { label, options, value, panel } = props;
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);

  /** Under the button, or above it where there is more room. */
  function place() {
    const at = button.current!.getBoundingClientRect();
    const below = window.innerHeight - at.bottom - 16;
    const above = at.top - 16;
    const up = below < Math.min(options.length * ROW + 16, 5.5 * ROW) && above > below;
    const width = Math.max(at.width, 176);
    Object.assign(list.current!.style, {
      width: `${width}px`,
      left: `${Math.max(8, Math.min(at.left, document.documentElement.clientWidth - width - 8))}px`,
      top: up ? "auto" : `${at.bottom + 6}px`,
      bottom: up ? `${window.innerHeight - at.top + 6}px` : "auto",
      maxHeight: `${Math.min(up ? above : below, 8.5 * ROW)}px`,
    });
  }

  // The page can move under an open list, as it does while a text is playing.
  useEffect(() => {
    if (!open) return;
    const follow = (e: Event) => {
      if (e.target instanceof Node && list.current?.contains(e.target)) return;
      const at = button.current!.getBoundingClientRect();
      if (at.bottom < 0 || at.top > window.innerHeight) list.current!.hidePopover();
      else place();
    };
    window.addEventListener("scroll", follow, { capture: true, passive: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("resize", follow);
    };
  });

  const items = () => [...list.current!.querySelectorAll<HTMLElement>("[role=option]")];

  function onToggle(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) return;
    const chosen = items().find((o) => o.ariaSelected === "true");
    if (!chosen) return;
    list.current!.scrollTop = chosen.offsetTop - list.current!.clientHeight / 2 + ROW / 2;
    chosen.focus({ preventScroll: true });
  }

  function close() {
    list.current!.hidePopover();
    button.current!.focus({ preventScroll: true });
  }

  function onKeyDown(e: KeyboardEvent) {
    const all = items();
    const now = all.indexOf(document.activeElement as HTMLElement);
    let to: number | undefined;
    if (e.key === "ArrowDown") to = Math.min(now + 1, all.length - 1);
    else if (e.key === "ArrowUp") to = Math.max(now - 1, 0);
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = all.length - 1;
    else if (e.key === "Tab") {
      e.preventDefault();
      return close();
    } else if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey && !e.altKey) {
      // Typing the start of a name goes to it.
      const { text, at } = typed.current;
      typed.current = { text: (e.timeStamp - at < 700 ? text : "") + e.key.toLowerCase(), at: e.timeStamp };
      const found = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (found >= 0) to = found;
    }
    if (to === undefined) return;
    e.preventDefault();
    all[to].focus();
  }

  return (
    <div className="flex min-w-0 flex-1">
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        popoverTarget={id}
        className={`flex min-h-15 w-full min-w-0 items-center gap-2 rounded-2xl px-4 pt-0! text-left text-ink ${panel ? "bg-white hover:bg-white/90" : "bg-deep/8 hover:bg-deep/12"}`}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          list.current!.showPopover();
        }}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-ink/80">{label}</span>{" "}
          <span className="block truncate font-medium">{options.find((o) => o.id === value)?.label}</span>
        </span>
        <svg aria-hidden viewBox="0 0 12 12" className={`size-3 shrink-0 fill-none stroke-current stroke-2 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      <div
        ref={list}
        id={id}
        popover="auto"
        role="listbox"
        aria-label={label}
        className="fixed inset-auto m-0 overflow-y-auto overscroll-contain rounded-2xl border border-ink/15 bg-card p-1.5 font-sans text-base text-ink shadow-[0_0.5rem_2rem_rgb(0_0_0/0.28)]"
        onBeforeToggle={(e) => e.newState === "open" && place()}
        onToggle={(e) => onToggle(e.newState === "open")}
        onKeyDown={onKeyDown}
      >
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="option"
            aria-selected={o.id === value}
            tabIndex={-1}
            className={`flex min-h-12 w-full items-center justify-between gap-2 rounded-xl px-3 text-left font-medium -outline-offset-2! hover:bg-deep/8 ${o.id === value ? "bg-deep/10 text-deep" : ""}`}
            onClick={() => {
              close();
              if (o.id !== value) props.onChange(o.id);
            }}
          >
            {o.label}
            {o.id === value && (
              <svg aria-hidden viewBox="0 0 16 16" className="-mt-[0.2em] size-4 shrink-0 fill-none stroke-current stroke-2">
                <path d="M2.5 8.5l3.5 3.5 7.5-8" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
