const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// Under a plan, as wide as its drawing: a 5 m scale bar (that share of the
// width, in container units; none without a scale), the sea at the bottom of
// the drawing, and north: the sea facade faces south-west (225°), so north is
// up and left.
export default function PlanLegend({ scale }: { scale?: number }) {
  return (
    <figcaption className={`@container mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4 ${LABEL}`}>
      <span className="flex items-center gap-3">
        {scale && (
          <>
            <span aria-hidden className="h-1.5 border-x border-b border-obsidian/60" style={{ width: `${scale * 100}cqw` }} />
            <span>
              <span className="sr-only">Scale bar: </span>5 m
            </span>
          </>
        )}
      </span>
      <span>
        Sea <span aria-hidden>↓</span>
      </span>
      <span className="flex items-center justify-self-end gap-2">
        <svg viewBox="0 0 12 12" aria-hidden className="size-4 -rotate-45 overflow-visible">
          <path d="M6 0.5 9.5 11 6 8.6 2.5 11Z" className="fill-obsidian/60" />
        </svg>
        <span>
          N<span className="sr-only">orth</span>
        </span>
      </span>
    </figcaption>
  );
}
