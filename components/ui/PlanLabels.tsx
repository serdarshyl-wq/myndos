"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PlanFloor } from "@/lib/floorPlans";

type Props = {
  floors: PlanFloor[];
  shown: number;
  frameWidth: number; // m: the drawing's width
  numbered: boolean; // a room whose name does not fit shows its list number
};

// The site's label, a step smaller: Satoshi 500, uppercase, 0.2em apart.
const SIZE = 10; // px
const TRACKING = 0.2; // em
const LEADING = 1.25;
const PAD = 8; // px kept clear around a name inside its room

let canvas: CanvasRenderingContext2D | null = null;
function textWidth(text: string) {
  canvas ??= document.createElement("canvas").getContext("2d");
  if (!canvas) return Infinity;
  const family = getComputedStyle(document.documentElement).getPropertyValue("--satoshi");
  canvas.font = `500 ${SIZE}px ${family}`;
  return canvas.measureText(text.toUpperCase()).width + text.length * TRACKING * SIZE;
}

// The name on one line, else on two (a line never starts with "/" and a
// number stays with its word: "Bedroom 3"), if it fits the room it has (px);
// null if it does not.
function fit(name: string, width: number, height: number) {
  const line = SIZE * LEADING;
  if (textWidth(name) <= width && line <= height) return [name];
  const words = name.split(" ");
  const splits = words
    .slice(1)
    .map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")])
    .filter(([, second]) => !second.startsWith("/") && !/^\d+$/.test(second));
  const best = splits.sort((a, b) => Math.max(...a.map(textWidth)) - Math.max(...b.map(textWidth)))[0];
  return best && Math.max(...best.map(textWidth)) <= width && 2 * line <= height ? best : null;
}

// The rooms' names over the drawing, each at its label point, in HTML so
// they keep their size at any size of the drawing. Where a name does not fit
// its room at the drawing's current size, its list number stands instead (or,
// without a list, nothing). Laid out once the drawing has a size and the font
// is in; the labels of the floors not shown fade with their drawings.
export default function PlanLabels({ floors, shown, frameWidth, numbered }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0); // px per metre
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / frameWidth));
    observer.observe(el);
    document.fonts.ready.then(() => setFonts(true));
    return () => observer.disconnect();
  }, [frameWidth]);

  const lines = useMemo(
    () =>
      scale && fonts
        ? floors.map((floor) =>
            floor.items.map(({ name, n, label }) => {
              const named = fit(name, label.width * scale - PAD, label.height * scale - PAD / 2);
              return named ?? (numbered ? [String(n).padStart(2, "0")] : []);
            }),
          )
        : null,
    [floors, scale, fonts, numbered],
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none absolute inset-0 font-satoshi font-medium tracking-[0.2em] text-obsidian/60 uppercase"
      style={{ fontSize: SIZE, lineHeight: LEADING }}
    >
      {lines &&
        floors.map((floor, i) => (
          <div
            key={floor.id}
            className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 ${i === shown ? "" : "opacity-0"}`}
          >
            {floor.items.map(({ id, label }, j) => (
              <span
                key={id}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap"
                style={{ left: `${label.at[0] * 100}%`, top: `${label.at[1] * 100}%` }}
              >
                {lines[i][j].map((text) => (
                  // The tracking after the last letter is taken back, so the
                  // name is centred on its point.
                  <span key={text} className="-mr-[0.2em] block">
                    {text}
                  </span>
                ))}
              </span>
            ))}
          </div>
        ))}
    </div>
  );
}
