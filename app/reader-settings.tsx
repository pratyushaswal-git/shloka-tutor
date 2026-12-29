"use client";

import { useId } from "react";
import { languages } from "@/lib/languages";
import { scripts } from "@/lib/script";
import { Choice } from "./choice";
import { readIn, save, textSizes, useSaved } from "./saved";
import { Select } from "./select";

/** How the page looks. The text behind changes at once, so each choice can be judged by eye. */
export function ReaderSettings({ panel }: { panel?: boolean }) {
  const sizeLabel = useId();
  const { textSize, dark, script, language } = useSaved();
  const step = "grid size-12 place-items-center rounded-full pt-0! font-medium disabled:opacity-40 " + (panel ? "bg-black/20" : "bg-deep/8");
  return (
    <div className="space-y-3 pb-4">
      <div className="flex items-center justify-between">
        <p id={sizeLabel}>Text size</p>
        <div role="group" aria-labelledby={sizeLabel} className="flex gap-2">
          <button className={`${step} text-base`} aria-label="Smaller text" disabled={textSize === 0} onClick={() => save({ textSize: textSize - 1 })}>A</button>
          <button className={`${step} text-2xl`} aria-label="Larger text" disabled={textSize === textSizes.length - 1} onClick={() => save({ textSize: textSize + 1 })}>A</button>
        </div>
      </div>
      <div className="flex gap-2.5">
        <Select panel={panel} label="Letters" options={scripts} value={script} onChange={readIn} />
        <Select panel={panel} label="Meanings" options={languages} value={language} onChange={(id) => save({ language: id })} />
      </div>
      <Choice
        label="Page"
        tone={panel ? "panel" : "page"}
        options={[{ id: "light", label: "Light page" }, { id: "dark", label: "Dark page" }]}
        value={dark ? "dark" : "light"}
        onChange={(id) => save({ dark: id === "dark" })}
      />
    </div>
  );
}
