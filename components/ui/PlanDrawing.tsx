import type { PlanBase, PlanFill, PlanFloor, PlanItem } from "@/lib/floorPlans";

type Props = {
  base: PlanBase;
  floors: PlanFloor[];
  shown: number; // the floor drawn; the others are faded out over it
  lit: string | null; // the room lit
  onLight?: (id: string | null) => void; // set: rooms take the pointer
  label?: string; // set: the drawing is an image with this name, else hidden
};

// Surfaces are opaque mixes of obsidian into bone (no colour of their own).
const mix = (tint: number) =>
  tint ? `color-mix(in srgb, var(--color-obsidian) ${tint}%, var(--color-bone))` : "var(--color-bone)";
// Lines keep their width at any size of the drawing.
const LINE = { vectorEffect: "non-scaling-stroke", pointerEvents: "none" } as const;

function Fills({ fills }: { fills: PlanFill[] }) {
  return fills.map(({ d, tint }, i) => <path key={i} d={d} style={{ fill: mix(tint) }} />);
}

// The plans of all three floors in one frame, on the ground they share. The
// floor shown is opaque; the others fade out over it (no fade with reduced
// motion). Outside walls and inside walls are filled, glass and doors drawn
// in thin lines, door swings and overhead outlines lighter. A room is lit by
// a tint over it; what lies on the ground is lit under the roofs over it.
export default function PlanDrawing({ base, floors, shown, lit, onLight, label }: Props) {
  // Only the floor shown takes the pointer (an explicit value would override
  // the none its faded group passes down).
  const room = (item: PlanItem, live: boolean) => (
    <path
      key={item.id}
      d={item.d}
      fillRule={item.evenOdd ? "evenodd" : undefined}
      pointerEvents={onLight && live ? "all" : "none"}
      onPointerEnter={onLight && (() => onLight(item.id))}
      onPointerLeave={onLight && (() => onLight(null))}
      className={`motion-safe:transition-[fill] motion-safe:duration-300 ${lit === item.id ? "fill-obsidian/12" : "fill-transparent"}`}
    />
  );

  return (
    <svg
      viewBox={base.viewBox}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="block h-auto w-full"
    >
      <Fills fills={base.fills} />
      <path d={base.faint} className="fill-none stroke-obsidian/35" strokeWidth={0.75} {...LINE} />
      <path d={base.details} className="fill-none stroke-obsidian/50" strokeWidth={1} {...LINE} />
      {floors.map((floor, i) => (
        <g
          key={floor.id}
          className="motion-safe:transition-opacity motion-safe:duration-500"
          opacity={i === shown ? 1 : 0}
          pointerEvents={i === shown ? undefined : "none"}
        >
          {floor.items.filter((item) => item.under).map((item) => room(item, i === shown))}
          <Fills fills={floor.fills} />
          {floor.items.filter((item) => !item.under).map((item) => room(item, i === shown))}
          <path d={floor.faint} className="fill-none stroke-obsidian/35" strokeWidth={0.75} {...LINE} />
          <path d={floor.dashed} className="fill-none stroke-obsidian/45" strokeWidth={0.75} strokeDasharray="4 3" {...LINE} />
          <path d={floor.details} className="fill-none stroke-obsidian" strokeWidth={0.9} {...LINE} />
          <path d={floor.partitions} className="fill-obsidian" pointerEvents="none" />
          <path d={floor.walls} className="fill-obsidian" pointerEvents="none" />
        </g>
      ))}
    </svg>
  );
}
