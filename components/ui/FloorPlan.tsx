// The villa's ground floor as a simple plan: living room, kitchen, WC, two
// bedrooms, and the pool and terrace in front. Schematic; the same for all 24.
// TODO: copy (room names, sizes)
const ROOMS = [
  { label: "Living", x: 90, y: 90 },
  { label: "Kitchen", x: 200, y: 60 },
  { label: "WC", x: 200, y: 135 },
  { label: "Bedroom 1", x: 270, y: 52 },
  { label: "Bedroom 2", x: 270, y: 127 },
];

export default function FloorPlan() {
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label="Ground floor plan" className="block h-auto w-full">
      <g className="fill-none stroke-obsidian" strokeWidth={1}>
        <rect x={10} y={10} width={300} height={150} strokeWidth={2} />
        <line x1={170} y1={10} x2={170} y2={160} />
        <line x1={230} y1={10} x2={230} y2={160} />
        <line x1={230} y1={85} x2={310} y2={85} />
        <line x1={170} y1={100} x2={230} y2={100} />
      </g>
      <g className="fill-obsidian font-satoshi" fontSize={11} textAnchor="middle">
        {ROOMS.map(({ label, x, y }) => (
          <text key={label} x={x} y={y}>
            {label}
          </text>
        ))}
        <text x={262} y={189} className="fill-obsidian/60">
          Terrace
        </text>
      </g>
      <rect x={10} y={168} width={200} height={32} rx={3} className="fill-obsidian" />
      <text x={110} y={189} textAnchor="middle" fontSize={11} className="fill-bone font-satoshi">
        Pool
      </text>
    </svg>
  );
}
