"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import PlanDrawing from "@/components/ui/PlanDrawing";
import PlanLabels from "@/components/ui/PlanLabels";
import PlanLegend from "@/components/ui/PlanLegend";
import { PILL, PillFace } from "@/components/ui/PillButton";
import type { PlanBase, PlanFloor } from "@/lib/floorPlans";

type Props = {
  base: PlanBase;
  floors: PlanFloor[];
  compact?: boolean; // the villa panel's: no room list, the drawing in a frame
};

const area = (m2: number) => `${m2.toFixed(1)} m²`;
const KEYS: Record<string, (i: number, last: number) => number> = {
  ArrowRight: (i, last) => (i === last ? 0 : i + 1),
  ArrowLeft: (i, last) => (i === 0 ? last : i - 1),
  Home: () => 0,
  End: (_, last) => last,
};

// The floor plans: a tab per floor (the drawings crossfade in one frame) and
// the floor's rooms beside the drawing, each with its net area. A room lights
// in both while its row or its place on the plan is hovered or focused; a
// pressed row keeps it lit (touch). The list is the drawing's text: the
// drawing itself is hidden from screen readers, except in the compact one.
export default function PlanViewer({ base, floors, compact = false }: Props) {
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [shown, setShown] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const lit = hovered ?? pinned;
  const floor = floors[shown];

  const show = (i: number) => {
    setShown(i);
    setHovered(null);
    setPinned(null);
  };
  const step = (event: KeyboardEvent, i: number) => {
    const to = KEYS[event.key]?.(i, floors.length - 1);
    if (to === undefined) return;
    event.preventDefault();
    show(to);
    tabs.current[to]?.focus();
  };

  const drawing = (
    <figure className="mx-auto w-full" style={compact ? undefined : { maxWidth: `calc((100svh - 12rem) * ${base.aspect})` }}>
      {/* Sized by its proportions, so the browser can leave it undrawn until
          it nears the screen (content-visibility) without the page's height
          changing under the scroll triggers below. */}
      <div className="relative [content-visibility:auto]" style={{ aspectRatio: base.aspect }}>
        <PlanDrawing
          base={base}
          floors={floors}
          shown={shown}
          lit={lit}
          onLight={compact ? undefined : setHovered}
          label={compact ? `${floor.label} plan` : undefined}
        />
        <PlanLabels floors={floors} shown={shown} frameWidth={5 / base.scale} numbered={!compact} />
      </div>
      <PlanLegend scale={base.scale} />
    </figure>
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Floors"
        className="-mx-8 flex gap-2 overflow-x-auto px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {floors.map((f, i) => (
          <button
            key={f.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${f.id}`}
            aria-selected={i === shown}
            aria-controls={`${id}-panel`}
            tabIndex={i === shown ? 0 : -1}
            onClick={() => show(i)}
            onKeyDown={(event) => step(event, i)}
            className={`${PILL} shrink-0 ${i === shown ? "border-obsidian" : "border-obsidian/20"}`}
          >
            <PillFace label={f.label} tone={i === shown ? "dark" : "light"} className="flex h-11 items-center px-5 whitespace-nowrap" />
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${floor.id}`}
        className={compact ? "mt-4 rounded-2xl border border-obsidian/15 p-4" : "mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start"}
      >
        {drawing}
        {!compact && (
          <ul aria-label={`${floor.label} rooms`} className="border-t border-obsidian/15">
            {floor.items.map((item) => (
              <li key={item.id}>
                {/* Its name, from its text: "Master bedroom, 21.6 m²". */}
                <button
                  type="button"
                  aria-pressed={pinned === item.id}
                  onPointerEnter={() => setHovered(item.id)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setPinned(pinned === item.id ? null : item.id)}
                  className={`flex w-full items-baseline justify-between gap-6 border-b border-obsidian/15 px-4 py-3 text-left font-satoshi text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-obsidian ${lit === item.id ? "bg-obsidian/5" : ""}`}
                >
                  <span className="flex items-baseline gap-4">
                    {/* The number the plan shows where the name does not fit. */}
                    <span aria-hidden className="w-6 text-xs tracking-[0.2em] text-obsidian/60 tabular-nums">
                      {String(item.n).padStart(2, "0")}
                    </span>
                    <span>
                      {item.name}
                      <span className="sr-only">,</span>
                    </span>
                  </span>
                  <span className="tabular-nums">{area(item.m2)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
