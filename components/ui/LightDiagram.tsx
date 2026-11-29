import PlanLegend from "@/components/ui/PlanLegend";
import { GOLDEN_SUN } from "@/lib/architecture";
import { LIGHT_DIAGRAM as D } from "@/lib/lightDiagram";

// Lines keep their width at any size of the drawing.
const LINE = { vectorEffect: "non-scaling-stroke" } as const;

// The light diagram (lib/lightDiagram.ts) as the server draws it: its end
// state, the sun at its golden-hour azimuth and the rays at full strength
// (useLightPath moves them with the scroll). The ground floor's outline and
// the pool in thin lines, the arc the sun travels dotted, the living room's
// sea glass heavy; the rays fade from the sun to the glass and on into the
// room. The diagram is described by the text beside it: hidden from screen
// readers.
export default function LightDiagram() {
  const { gradient: g, sun } = D;

  return (
    <figure className="mx-auto w-full" style={{ maxWidth: `calc((100svh - 10rem) * ${D.aspect})` }}>
      <div className="relative" style={{ aspectRatio: D.aspect }}>
        <svg viewBox={D.viewBox} aria-hidden className="block h-auto w-full">
          <defs>
            <linearGradient id="light-rays" gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
              <stop offset={0} style={{ stopColor: "var(--color-obsidian)", stopOpacity: 0 }} />
              <stop offset={g.glass} style={{ stopColor: "var(--color-obsidian)", stopOpacity: 0.85 }} />
              <stop offset={1} style={{ stopColor: "var(--color-obsidian)", stopOpacity: 0.15 }} />
            </linearGradient>
            <clipPath id="light-room">
              <path d={D.clip} clipRule="evenodd" />
            </clipPath>
          </defs>
          <path d={D.pool} className="fill-none stroke-obsidian/50" strokeWidth={1} {...LINE} />
          <path d={D.water} className="fill-none stroke-obsidian/35" strokeWidth={0.75} {...LINE} />
          <path d={D.house} className="fill-none stroke-obsidian" strokeWidth={1.25} {...LINE} />
          <path d={D.arc} className="fill-none stroke-obsidian/40" strokeWidth={1} strokeDasharray="1 5" strokeLinecap="round" {...LINE} />
          <g data-light="rays" clipPath="url(#light-room)">
            <path d={D.rays} fill="none" stroke="url(#light-rays)" strokeWidth={1.25} {...LINE} />
          </g>
          <path d={D.glass} className="fill-none stroke-obsidian" strokeWidth={4} {...LINE} />
          <g data-light="sun" data-origin={D.origin} data-trail={D.trail}>
            <circle cx={sun.cx} cy={sun.cy} r={sun.r * 2} className="fill-none stroke-obsidian/40" strokeWidth={0.75} {...LINE} />
            <circle cx={sun.cx} cy={sun.cy} r={sun.r} className="fill-obsidian" />
          </g>
        </svg>
        <span
          data-light="label"
          aria-hidden
          className="absolute -translate-x-1/2 -translate-y-1/2 font-satoshi text-xs font-medium tracking-[0.2em] whitespace-nowrap text-obsidian/60 uppercase"
          style={{ left: `${D.label[0] * 100}%`, top: `${D.label[1] * 100}%` }}
        >
          {GOLDEN_SUN.azimuth}°
        </span>
      </div>
      <PlanLegend />
    </figure>
  );
}
