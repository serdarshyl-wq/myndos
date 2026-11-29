import { PLAN_H, PLAN_PLOTS, PLAN_W, PLOTS_EXTENT } from "@/lib/sitePlanView";

// The plots' extent on the site plan, with a margin: the mini plan's frame.
const PAD = 0.02;
const { x0, x1, y0, y1 } = PLOTS_EXTENT;
const X0 = (x0 - PAD) * PLAN_W;
const Y0 = (y0 - PAD) * PLAN_H;
const W = (x1 - x0 + 2 * PAD) * PLAN_W;
const H = (y1 - y0 + 2 * PAD) * PLAN_H;

// The 24 plots in small, one filled: a card's corner, the villa sheet's top.
export default function MiniPlan({
  id,
  className = "w-28 shrink-0",
}: {
  id: number;
  className?: string;
}) {
  return (
    <svg
      viewBox={`${X0} ${Y0} ${W} ${H}`}
      aria-hidden
      className={`h-auto ${className}`}
    >
      {PLAN_PLOTS.map((plot) => (
        <polygon
          key={plot.id}
          points={plot.points}
          vectorEffect="non-scaling-stroke"
          strokeWidth={1}
          className={
            plot.id === id
              ? "fill-obsidian stroke-obsidian"
              : "fill-transparent stroke-obsidian/30"
          }
        />
      ))}
    </svg>
  );
}
