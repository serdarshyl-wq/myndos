import { PLAN_PLOTS } from "@/lib/sitePlanView";
import { STATUS_LABEL, VILLAS, plotSize, villaNumber } from "@/lib/villas";

// The small card over a plot: its number, size and status. It hangs just
// above the plot's top edge, centred on it.
export default function PlotLabel({ id }: { id: number }) {
  const villa = VILLAS[id - 1];
  const [x, y] = PLAN_PLOTS[id - 1].top;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+0.75rem)] rounded-xl bg-bone px-4 py-3 text-obsidian shadow-[0_10px_30px_-12px_rgb(42_39_37/0.5)]"
      style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
    >
      <p className="font-zodiak text-xl leading-none">Villa {villaNumber(id)}</p>
      <p className="mt-2 font-satoshi text-sm leading-none font-medium whitespace-nowrap">
        {plotSize(villa.plot)} · {STATUS_LABEL[villa.status]}
      </p>
    </div>
  );
}
