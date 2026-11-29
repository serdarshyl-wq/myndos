"use client";

import { useState, type ComponentProps } from "react";

// A checkbox drawn by the site: the real input lies over the box, see-through
// (still the one a click, a key or a screen reader reaches; the whole label
// is clickable). The box has the fields' thin line and turns dark on focus
// and when marked invalid, as they do. Ticked, its dark fill grows in (0.9 to
// 1) and a bone tick draws itself along its line; unticked, both run back.
// With reduced motion the tick just appears.
export default function Checkbox({ label, ...input }: ComponentProps<"input"> & { label: string }) {
  const [on, setOn] = useState(false);
  const MOTION = "motion-reduce:transition-none";

  return (
    <label className="flex cursor-pointer items-start gap-3 font-satoshi text-base">
      <span className="relative mt-1 grid size-[18px] shrink-0">
        <input
          {...input}
          type="checkbox"
          checked={on}
          onChange={(event) => setOn(event.currentTarget.checked)}
          className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
        />
        <span
          aria-hidden
          className="pointer-events-none col-start-1 row-start-1 rounded-[5px] border border-obsidian/20 transition-colors duration-200 peer-focus-visible:border-obsidian peer-aria-invalid:border-obsidian"
        />
        <span
          aria-hidden
          className={`pointer-events-none col-start-1 row-start-1 rounded-[5px] bg-obsidian transition-[scale,opacity] duration-200 ${MOTION} ${on ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
        />
        <svg viewBox="0 0 18 18" aria-hidden className="pointer-events-none col-start-1 row-start-1 size-full">
          <path
            d="M4.5 9.5 7.5 12.5 13.5 5.5"
            pathLength={1}
            fill="none"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`stroke-bone [stroke-dasharray:1] transition-[stroke-dashoffset] duration-250 ease-out ${MOTION} ${on ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]"}`}
          />
        </svg>
      </span>
      {label}
    </label>
  );
}
