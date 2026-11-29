import type { CSSProperties } from "react";
import NorthArrow from "@/components/ui/NorthArrow";
import { MAP_AREAS, MAP_PLACES } from "@/lib/location";
import map from "@/lib/locationMap.json";

// Lines keep their width at any size of the map.
const LINE = { vectorEffect: "non-scaling-stroke" } as const;
const [, , width, height] = map.viewBox.split(" ").map(Number);
const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] uppercase";
// A thin ring of the page's bone behind the letters, so a name reads where it
// crosses the coast.
const HALO = "[paint-order:stroke_fill] [-webkit-text-stroke:3px_var(--color-bone)]";
// The drawing fades out towards every edge instead of stopping at the frame.
const FADE: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 90%, transparent)",
  maskComposite: "intersect",
};
// Where a name sits beside its dot. "wideLeft": at the left on wide screens,
// above on narrow ones, where the map has no room for it at the left (and
// below it would meet Bodrum's).
const LEFT = "right-0 top-0 mr-4 -translate-y-1/2 text-right";
const BELOW = "left-0 top-0 mt-4 -translate-x-1/2 text-center";
const ABOVE = "left-0 bottom-0 mb-4 -translate-x-1/2 text-center";
const SIDE = {
  left: LEFT,
  below: BELOW,
  wideLeft: `${ABOVE} lg:right-0 lg:left-auto lg:top-0 lg:bottom-auto lg:mb-0 lg:mr-4 lg:translate-x-0 lg:-translate-y-1/2 lg:text-right`,
};
const spot = ({ x, y }: { x: number; y: number }) => ({ left: `${x * 100}%`, top: `${y * 100}%` });

// The map (scripts/location-map.mjs, OpenStreetMap's coastline): the land of
// the Bodrum Peninsula and the islands lightly filled, its coast a thin line,
// north up, fading out towards the edges. The villas, Bodrum and the airport
// as dots with their names, the sea and Kos named faintly (in HTML, so the
// names keep their size). From Gümüşlük two arcs, dashed, symbolic of the
// way to Bodrum and to the airport; each is seen through a mask drawn along
// it (useRouteDraw), which the server draws whole. Described by the
// distances beside it: hidden from screen readers.
export default function RouteMap() {
  const routes = Object.entries(map.routes);

  return (
    <figure className="mx-auto w-full" style={{ maxWidth: `calc((100svh - 10rem) * ${map.aspect})` }}>
      <div className="relative [content-visibility:auto]" style={{ aspectRatio: map.aspect }}>
        <svg viewBox={map.viewBox} aria-hidden className="block h-auto w-full" style={FADE}>
          <defs>
            {routes.map(([id, d]) => (
              <mask key={id} id={`route-${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
                <path
                  d={d}
                  data-route-draw
                  pathLength={1}
                  fill="none"
                  stroke="white"
                  strokeWidth={2}
                  strokeDasharray="1 1"
                  strokeDashoffset={0}
                />
              </mask>
            ))}
          </defs>
          <path d={map.land} className="fill-obsidian/[0.07] stroke-obsidian/55" strokeWidth={0.75} {...LINE} />
          {routes.map(([id, d]) => (
            <path
              key={id}
              d={d}
              mask={`url(#route-${id})`}
              className="fill-none stroke-obsidian"
              strokeWidth={1.25}
              strokeDasharray="4 4"
              {...LINE}
            />
          ))}
        </svg>
        {MAP_AREAS.map(({ id, name }) => (
          <span
            key={id}
            aria-hidden
            className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-obsidian/40 ${LABEL} ${HALO}`}
            style={spot(map.areas[id])}
          >
            {name}
          </span>
        ))}
        {MAP_PLACES.map((place) => {
          const home = "home" in place;
          return (
            <span key={place.id} aria-hidden className="absolute" style={spot(map.places[place.id])}>
              <span
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-obsidian ${home ? "size-3 ring-1 ring-obsidian/40 ring-offset-4 ring-offset-bone" : "size-2"}`}
              />
              <span className={`absolute whitespace-nowrap ${SIDE[place.side]} ${LABEL} ${HALO}`}>
                <span className={`block ${home ? "text-obsidian" : "text-obsidian/60"}`}>{place.name}</span>
                {"note" in place && <span className="mt-1 block text-obsidian/60">{place.note}</span>}
              </span>
            </span>
          );
        })}
      </div>
      <figcaption className={`mt-4 flex items-center justify-between gap-6 text-obsidian/60 ${LABEL}`}>
        {/* OpenStreetMap's licence (ODbL) asks for this wherever its data is shown. */}
        <span className="text-[0.625rem] tracking-[0.1em] normal-case">© OpenStreetMap contributors</span>
        <NorthArrow />
      </figcaption>
    </figure>
  );
}
