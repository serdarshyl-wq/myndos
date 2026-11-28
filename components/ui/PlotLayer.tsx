import type { KeyboardEvent } from "react";
import { HERO_TITLE_SHADOW } from "@/lib/constants";
import { PLAN, PLAN_H, PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";
import { VILLAS, villaLabel, villaNumber, type VillaStatus } from "@/lib/villas";

// Outline per status: available a clear line, reserved a dashed one, sold a
// softer line over a light darkening, still readable. Under the pointer or on
// focus a plot takes a bone fill and a heavier line; picked, more of both.
const LOOK: Record<VillaStatus, string> = {
  available: "stroke-bone",
  reserved: "stroke-bone",
  sold: "stroke-bone/70",
};
const WIDTH = { rest: 2, hover: 3, picked: 4 };

type Props = {
  hover: number | null;
  picked: number | null;
  onHover: (id: number | null) => void;
  onPick: (id: number) => void;
};

// The site plan's plots over the render and the 3D scene: one polygon per
// villa from plots.json, with its number. Each is a button: Tab reaches it,
// Enter or Space picks it.
export default function PlotLayer({ hover, picked, onHover, onPick }: Props) {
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
        const state = id === picked ? "picked" : id === hover ? "hover" : "rest";
        const fill =
          state === "picked"
            ? "fill-bone/50"
            : state === "hover"
              ? "fill-bone/30"
              : villa.status === "sold"
                ? "fill-obsidian/30"
                : "fill-transparent";
        return (
          <g key={id}>
            <polygon
              points={points}
              role="button"
              tabIndex={0}
              aria-label={villaLabel(villa)}
              aria-pressed={id === picked}
              strokeDasharray={villa.status === "reserved" ? PLAN.dash : undefined}
              strokeWidth={WIDTH[state]}
              vectorEffect="non-scaling-stroke"
              className={`cursor-pointer transition-[fill,stroke-width] duration-300 outline-none ${LOOK[villa.status]} ${fill}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && onHover(id)}
              onFocus={() => onHover(id)}
              onBlur={() => onHover(null)}
              onClick={() => onPick(id)}
              onKeyDown={key(id)}
            />
            <text
              x={center[0]}
              y={center[1]}
              textAnchor="middle"
              dominantBaseline="central"
              className={`pointer-events-none fill-bone font-satoshi font-semibold ${villa.status === "sold" ? "opacity-80" : ""}`}
              style={{ fontSize: PLAN.numberSize, textShadow: HERO_TITLE_SHADOW }}
            >
              {villaNumber(id)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
