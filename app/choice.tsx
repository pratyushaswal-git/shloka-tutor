"use client";

import { useId } from "react";

/** A row of options where exactly one is chosen. */
export function Choice<T extends string>(props: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="float-left mr-3 text-sm font-medium">{props.label}</legend>
      {props.options.map((o) => (
        <label
          key={o.id}
          className="flex min-h-11 cursor-pointer items-center rounded-full border border-stone-300 bg-white px-4 text-sm has-checked:border-orange-800 has-checked:bg-orange-800 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
        >
          <input
            type="radio"
            className="sr-only"
            name={name}
            checked={props.value === o.id}
            onChange={() => props.onChange(o.id)}
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
