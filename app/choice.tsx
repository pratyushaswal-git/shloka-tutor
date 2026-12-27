"use client";

import { useId } from "react";

const tones = {
  /** On the coloured panel. */
  panel: { row: "bg-black/20", chosen: "has-checked:bg-white has-checked:text-deep" },
  /** On the page. */
  page: { row: "bg-deep/8", chosen: "has-checked:bg-deep has-checked:text-ground" },
};

/** A row of options where exactly one is chosen. */
export function Choice<T extends string>(props: {
  label: string;
  options: { id: T; label: string; done?: boolean }[];
  value: T;
  onChange: (value: T) => void;
  tone?: keyof typeof tones;
}) {
  const name = useId();
  const tone = tones[props.tone ?? "page"];
  return (
    <fieldset>
      <legend className="sr-only">{props.label}</legend>
      <div className={`flex rounded-full p-1 ${tone.row}`}>
        {props.options.map((o) => (
          <label
            key={o.id}
            className={`flex min-h-11 flex-auto cursor-pointer items-center justify-center gap-1 rounded-full px-2 text-center text-sm leading-tight min-[360px]:whitespace-nowrap sm:text-base font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${tone.chosen}`}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              checked={props.value === o.id}
              onChange={() => props.onChange(o.id)}
            />
            {o.done && <span aria-label="done:">✓</span>}
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
