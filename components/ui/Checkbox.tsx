"use client";

import { useState, type ComponentProps } from "react";

// Ticking: the dark fill grows out from the box's middle to fill it, and once
// it has, the bone tick draws itself along its line. Unticking runs it back:
// the tick first, then the fill shrinking to the middle.
const FILL = { duration: 220, delay: 180 }; // ms; the delay waits for the tick on the way back
const TICK = { duration: 300, back: 180 }; // ms, drawing; undrawing

// A checkbox drawn by the site: the real input lies over the box, see-through
// (still the one a click, a key or a screen reader reaches; the whole label
// is clickable). The box has the fields' thin line and turns dark on focus
// and when marked invalid, as they do. With reduced motion the fill and the
// tick just appear.
export default function Checkbox({ label, ...input }: ComponentProps<"input"> & { label: string }) {
  const [on, setOn] = useState(false);
  const fill = { transitionDuration: `${FILL.duration}ms`, transitionDelay: on ? "0ms" : `${FILL.delay}ms` };
  const tick = {
    transitionDuration: `${on ? TICK.duration : TICK.back}ms`,
    transitionDelay: on ? `${FILL.duration}ms` : "0ms",
  };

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
          style={fill}
          className={`pointer-events-none col-start-1 row-start-1 origin-center rounded-[5px] bg-obsidian transition-[scale] ease-out motion-reduce:transition-none ${on ? "scale-100" : "scale-0"}`}
        />
        {/* Positioned: the scaled fill would otherwise be painted over it. */}
        <svg viewBox="0 0 18 18" aria-hidden className="pointer-events-none relative col-start-1 row-start-1 size-full">
          <path
            d="M4.5 9.5 7.5 12.5 13.5 5.5"
            pathLength={1}
            fill="none"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={tick}
            className={`stroke-bone [stroke-dasharray:1] transition-[stroke-dashoffset] ease-in-out motion-reduce:transition-none ${on ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]"}`}
          />
        </svg>
      </span>
      {label}
    </label>
  );
}
