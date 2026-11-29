import Image from "next/image";
import { PLAN, PLAN_H, PLAN_IMAGE, PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";
import { PLOT_ZOOM } from "@/lib/villaSplit";
import { villaNumber } from "@/lib/villas";

// Where a villa's plot lies: the site plan picture (the page's own, already
// loaded), PLOT_ZOOM times closer on the plot, its outline lit and its number
// on the plan's pill. Moved there with a transform, held so the picture always
// fills the frame; another plot glides over. Fills its (16:9) parent.
export default function PlotCloseup({ id }: { id: number }) {
  const { points, center } = PLAN_PLOTS[id - 1];
  // Picture point p lands at shift + PLOT_ZOOM * p (fractions of the frame).
  const shift = (c: number) => Math.min(0, Math.max(1 - PLOT_ZOOM, 0.5 - PLOT_ZOOM * c)) * 100;
  const x = shift(center[0] / PLAN_W);
  const y = shift(center[1] / PLAN_H);

  return (
    <div className="absolute inset-0 overflow-hidden bg-obsidian">
      <div
        className="absolute inset-0 origin-top-left transition-transform duration-700 ease-in-out"
        style={{ transform: `translate(${x}%, ${y}%) scale(${PLOT_ZOOM})` }}
      >
        {/* The page's own sizes: the same copy as the site plan's, already
            loaded (a 45vw frame, PLOT_ZOOM closer, shows it at ~90vw). */}
        <Image src={PLAN_IMAGE.src} alt="" fill sizes="100vw" className="object-cover" />
        <svg viewBox={`0 0 ${PLAN_W} ${PLAN_H}`} aria-hidden className="absolute inset-0 size-full">
          <polygon
            points={points}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2}
            className="fill-bone/40 stroke-bone"
          />
          <rect
            x={center[0] - PLAN.pill.width / 2}
            y={center[1] - PLAN.pill.height / 2}
            width={PLAN.pill.width}
            height={PLAN.pill.height}
            rx={PLAN.pill.height / 2}
            className="fill-obsidian/60"
          />
          <text
            x={center[0]}
            y={center[1]}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-bone font-satoshi font-semibold"
            style={{ fontSize: PLAN.numberSize }}
          >
            {villaNumber(id)}
          </text>
        </svg>
      </div>
    </div>
  );
}
