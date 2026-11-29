// North, as on the plans' legends: a small arrow and "N", turned `turn`
// degrees from straight up (the floor plans' north is up and to the left).
export default function NorthArrow({ turn = 0 }: { turn?: number }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 12 12" aria-hidden className="size-4 overflow-visible" style={{ rotate: `${turn}deg` }}>
        <path d="M6 0.5 9.5 11 6 8.6 2.5 11Z" className="fill-obsidian/60" />
      </svg>
      <span>
        N<span className="sr-only">orth</span>
      </span>
    </span>
  );
}
