import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PILL, PillFace } from "@/components/ui/PillButton";
import StatusMark from "@/components/ui/StatusMark";
import { LIST_STEP } from "@/lib/villaFilters";
import { STATUS_LABEL, VILLA_SHARED, elevation, plotSize, villaNumber, type Villa } from "@/lib/villas";

type Props = {
  villas: Villa[]; // filtered and in order (the filters above the plan)
  hover: number | null;
  picked: number | null;
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
};

const COLUMNS = "grid grid-cols-[6rem_1.2fr_1fr_1fr_1.2fr] items-center gap-6 px-4";
const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// "All villas" under the site plan: one line of what they share, then a
// compact list, one row a villa: number, status (with the legend's sign), plot,
// row, height above the sea. Each row is a button: it lights the plot on the
// plan while hovered or focused and opens the villa when pressed. Sold villas
// stay in the list, faded. It shows LIST_STEP rows at first and LIST_STEP more
// per "View more", focus moving to the first new row.
export default function VillaList({ villas, hover, picked, onHover, onOpen }: Props) {
  const [count, setCount] = useState(LIST_STEP);
  const list = useRef<HTMLUListElement>(null);
  const more = () => {
    flushSync(() => setCount(count + LIST_STEP));
    list.current?.children[count]?.querySelector("button")?.focus();
  };

  return (
    <section aria-labelledby="villas-heading" className="px-8 pt-24 pb-32 text-obsidian">
      <div className="mb-10 flex scroll-mt-24 items-end justify-between gap-12">
        <h2 id="villas-heading" className="scroll-mt-24 font-zodiak text-[3vw] leading-none font-normal">
          All villas
        </h2>
        <dl className="flex gap-10 font-satoshi text-sm">
          {VILLA_SHARED.map(({ label, value }) => (
            <div key={label} className="flex gap-3">
              <dt className="font-medium tracking-[0.2em] text-obsidian/60 uppercase">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div aria-hidden className={`${COLUMNS} border-b border-obsidian/15 pb-3 ${LABEL}`}>
        <span>Villa</span>
        <span>Status</span>
        <span>Plot</span>
        <span>Row</span>
        <span>Elevation</span>
      </div>
      <ul ref={list} aria-label="Villas" aria-live="polite">
        {villas.slice(0, count).map(({ id, plot, row, status }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={picked === id}
              onPointerEnter={() => onHover(id)}
              onPointerLeave={() => onHover(null)}
              onFocus={() => onHover(id)}
              onBlur={() => onHover(null)}
              onClick={() => onOpen(id)}
              className={`${COLUMNS} w-full border-b border-obsidian/15 py-4 text-left font-satoshi text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-obsidian ${hover === id || picked === id ? "bg-obsidian/5" : ""} ${status === "sold" ? "text-obsidian/55" : ""}`}
            >
              <span className="font-zodiak text-3xl leading-none font-normal">
                <span className="sr-only">Villa </span>
                {villaNumber(id)}
              </span>
              <span className="flex items-center gap-3 text-sm tracking-[0.2em] uppercase">
                <StatusMark status={status} />
                {STATUS_LABEL[status]}
              </span>
              <span>{plotSize(plot)}</span>
              <span>Row {row}</span>
              <span>{elevation(row)}</span>
            </button>
          </li>
        ))}
      </ul>
      {villas.length > count && (
        <button
          type="button"
          onClick={more}
          className={`${PILL} mx-auto mt-10 block border-obsidian/20`}
        >
          <PillFace label="View more" className="flex h-12 items-center px-8" />
        </button>
      )}
      {villas.length === 0 && (
        // TODO: copy
        <p className="mt-10 rounded-2xl border border-dashed border-obsidian/30 p-12 text-center font-satoshi">
          No villas match these filters.
        </p>
      )}
    </section>
  );
}
