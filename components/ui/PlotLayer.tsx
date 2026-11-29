import type { KeyboardEvent } from "react";
import { PLAN, PLAN_H, PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";
import {
  VILLAS,
  villaLabel,
  villaNumber,
  type VillaStatus,
} from "@/lib/villas";

// Outline per status: available a clear line, reserved a dashed one, sold a
// thin line over a dark veil (the legend's sign), its number still bone.
// Under the pointer or on focus a plot takes a bone fill and a heavier line;
// picked, more of both. Plots the list's filters leave out fade (never the
// picked one); with a villa open the others fade a little.
const LOOK: Record<VillaStatus, string> = {
  available: "stroke-bone",
  reserved: "stroke-bone",
  sold: "stroke-bone/70",
};
const WIDTH = { rest: 2, hover: 3, picked: 4 };
const SOLD_WIDTH = 1;

type Props = {
  hover: number | null;
  picked: number | null;
  open: number | null;
  kept: Set<number>;
  onHover: (id: number | null) => void;
  onPick: (id: number) => void;
};

// The site plan's plots over the render and the 3D scene: one polygon per
// villa from plots.json, with its number. Each is a button: Tab reaches it,
// Enter or Space picks it.
export default function PlotLayer({
  hover,
  picked,
  open,
  kept,
  onHover,
  onPick,
}: Props) {
  const key = (id: number) => (event: KeyboardEvent) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onPick(id);
  };

  return (
    <svg
      viewBox={`0 0 ${PLAN_W} ${PLAN_H}`}
      className="absolute inset-0 size-full"
      aria-label="Site plan: 24 villas"
      onPointerLeave={() => onHover(null)}
    >
      {PLAN_PLOTS.map(({ id, points, center }) => {
        const villa = VILLAS[id - 1];
        const state =
          id === picked ? "picked" : id === hover ? "hover" : "rest";
        const fill =
          state === "picked"
            ? "fill-bone/50"
            : state === "hover"
              ? "fill-bone/30"
              : villa.status === "sold"
                ? "fill-obsidian/45"
                : "fill-transparent";
        return (
          <g
            key={id}
            className={`transition-opacity duration-500 ${kept.has(id) || id === picked ? "" : "opacity-25"}`}
          >
            <polygon
              points={points}
              role="button"
              tabIndex={0}
              aria-label={villaLabel(villa)}
              aria-pressed={id === picked}
              strokeDasharray={
                villa.status === "reserved" ? PLAN.dash : undefined
              }
              strokeWidth={
                state === "rest" && villa.status === "sold"
                  ? SOLD_WIDTH
                  : WIDTH[state]
              }
              vectorEffect="non-scaling-stroke"
              className={`cursor-pointer transition-[fill,stroke-width,opacity] duration-300 outline-none ${LOOK[villa.status]} ${fill} ${open !== null && id !== open ? "opacity-50" : ""}`}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && onHover(id)
              }
              onFocus={() => onHover(id)}
              onBlur={() => onHover(null)}
              onClick={() => onPick(id)}
              onKeyDown={key(id)}
            />
            {/* The number on a small dark pill, readable over any roof. */}
            <g data-plot-number>
              <rect
                x={center[0] - PLAN.pill.width / 2}
                y={center[1] - PLAN.pill.height / 2}
                width={PLAN.pill.width}
                height={PLAN.pill.height}
                rx={PLAN.pill.height / 2}
                className="pointer-events-none fill-obsidian/60"
              />
              <text
                x={center[0]}
                y={center[1]}
                textAnchor="middle"
                dominantBaseline="central"
                className="pointer-events-none fill-bone font-satoshi font-semibold"
                style={{ fontSize: PLAN.numberSize }}
              >
                {villaNumber(id)}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
