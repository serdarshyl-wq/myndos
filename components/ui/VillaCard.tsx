import * as m from "motion/react-m";
import MiniPlan from "@/components/ui/MiniPlan";
import StatusMark from "@/components/ui/StatusMark";
import { ROW_ELEVATION, STATUS_LABEL, plotSize, villaNumber, type Villa } from "@/lib/villas";

type Props = {
  villa: Villa;
  index: number; // place in the list, for the entrance stagger
  lit: boolean; // under the pointer here or on the plan
  picked: boolean;
  reduced: boolean;
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
};

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] uppercase text-obsidian/60";

// One villa in the list: its number, status, plot size, row and height above
// the sea, and the mini plan with its plot. A button: it lifts the plot on the
// plan while hovered or focused, and opens the villa (onOpen) when pressed.
// Sold villas stay in the list, faded. Its own text (Villa 01, Available,
// Plot 1,420 m², Row 1 ...) is what a screen reader reads.
export default function VillaCard({ villa, index, lit, picked, reduced, onHover, onOpen }: Props) {
  const { id, plot, row, status } = villa;
  const border = picked ? "border-obsidian ring-1 ring-obsidian" : lit ? "border-obsidian" : "border-obsidian/15";

  return (
    <m.button
      type="button"
      layout={!reduced}
      data-villa={id}
      aria-pressed={picked}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: reduced ? 0 : (index % 4) * 0.06 }}
      onPointerEnter={() => onHover(id)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
      onClick={() => onOpen(id)}
      className={`flex flex-col rounded-2xl border bg-bone p-6 text-left text-obsidian transition-[border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian ${border} ${status === "sold" ? "opacity-55" : ""}`}
    >
      <span className="flex items-start justify-between gap-4">
        <span>
          <span className={`block ${LABEL}`}>Villa</span>
          <span className="mt-2 block font-zodiak text-6xl leading-none">{villaNumber(id)}</span>
        </span>
        <MiniPlan id={id} />
      </span>
      <span className="mt-6 flex items-center gap-3 font-satoshi text-sm font-medium tracking-[0.2em] uppercase">
        <StatusMark status={status} />
        {STATUS_LABEL[status]}
      </span>
      <span className="mt-6 grid grid-cols-2 gap-4 border-t border-obsidian/15 pt-4 font-satoshi">
        <span>
          <span className={`block ${LABEL}`}>Plot</span>
          <span className="mt-1 block text-base font-medium">{plotSize(plot)}</span>
        </span>
        <span>
          <span className={`block ${LABEL}`}>Row {row}</span>
          <span className="mt-1 block text-base font-medium">≈ {ROW_ELEVATION[row]} m above sea</span>
        </span>
      </span>
    </m.button>
  );
}
