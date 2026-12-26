"use client";

/** For choices too many to show side by side. Phones open their own full-size list. */
export function Select<T extends string>(props: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** On the coloured panel. */
  panel?: boolean;
}) {
  return (
    <label className={`flex min-h-15 min-w-0 flex-1 cursor-pointer flex-col justify-center rounded-2xl px-4 pt-0! text-left text-sm has-focus-visible:outline-3 ${props.panel ? "bg-white text-ink/80" : "bg-deep/8 text-ink/80"}`}>
      {props.label}
      <select
        className="w-full cursor-pointer appearance-none bg-transparent bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2012%2012%22%3E%3Cpath%20d=%22M2%204l4%204%204-4%22%20fill=%22none%22%20stroke=%22%23777%22%20stroke-width=%222%22/%3E%3C/svg%3E')] bg-size-[0.75rem] bg-position-[right_center] bg-no-repeat pr-5 text-base font-medium text-ink outline-none"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value as T)}
      >
        {props.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </label>
  );
}
