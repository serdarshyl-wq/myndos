import { GOLDEN_SUN } from "@/lib/architecture";
import { PLAN_SHAPES } from "@/lib/floorPlans";
import { arc, box, line, ring, toFrame, water, type Point } from "@/lib/planGeometry";

// The light and orientation diagram, drawn from the plan: the ground floor's
// outline and the pool, oriented as the floor plans are (the sea below, north
// up and to the left). The golden-hour sun stands on an arc around the living
// room's sea glass, at its azimuth; parallel rays run from it through that
// glass into the room. Built on the server; only the paths reach the page.

const { house, living, glass, pool, water: waterRect, step: poolStep, bearings } = PLAN_SHAPES;

const RADIUS = 16; // m, from the glass to the sun on the drawing
const SUN = 0.7; // m, the sun's radius; its halo's is twice that
const RAYS = 5; // across the glass
const INSIDE = 9; // m a ray runs past the glass (the room clips it)
const TRAIL = 50; // degrees of arc the sun travels before its azimuth
const PAST = 10; // degrees the arc runs on beyond it
const MARGIN = 1.6; // m around everything

// A bearing as a direction in the plan: the east facade faces bearings.east,
// along +x; bearings turn clockwise, the plan's angles anticlockwise.
const toward = (bearing: number): Point => {
  const a = ((bearings.east - bearing) * Math.PI) / 180;
  return [Math.cos(a), Math.sin(a)];
};
// p moved k m along d.
const move = (p: Point, d: Point, k: number): Point => [p[0] + d[0] * k, p[1] + d[1] * k];

const [g0, g1] = glass;
const centre: Point = [(g0[0] + g1[0]) / 2, g0[1]];
const sunward = toward(GOLDEN_SUN.azimuth);
const sun = move(centre, sunward, RADIUS);
const outside = RADIUS - 2.5 * SUN; // rays stop short of the sun
const rays = Array.from({ length: RAYS }, (_, i) => {
  const t = (i + 0.5) / RAYS;
  const p: Point = [g0[0] + (g1[0] - g0[0]) * t, g0[1]];
  return line(move(p, sunward, outside), move(p, sunward, -INSIDE));
}).join("");
const arcFrom = move(centre, toward(GOLDEN_SUN.azimuth - TRAIL), RADIUS);
const arcTo = move(centre, toward(GOLDEN_SUN.azimuth + PAST), RADIUS);

// The frame: everything drawn, the arc sampled every degree, with a margin.
const points = [
  ...house,
  [pool[0], pool[2]] as Point,
  [pool[1], pool[3]] as Point,
  ...Array.from({ length: TRAIL + PAST + 1 }, (_, i) =>
    move(centre, toward(GOLDEN_SUN.azimuth - TRAIL + i), RADIUS),
  ),
].map(toFrame);
const xs = points.map(([x]) => x);
const ys = points.map(([, y]) => y);
const [x0, y0] = [Math.min(...xs) - MARGIN - SUN, Math.min(...ys) - MARGIN - SUN];
const [width, height] = [Math.max(...xs) + MARGIN + SUN - x0, Math.max(...ys) + MARGIN + SUN - y0];
const r2 = (v: number) => Math.round(v * 100) / 100;
const shareOf = (p: Point) => {
  const [x, y] = toFrame(p);
  return [(x - x0) / width, (y - y0) / height] as Point;
};
const [sx, sy] = toFrame(sun);
const [cx, cy] = toFrame(centre);
const [rx1, ry1] = toFrame(move(centre, sunward, outside));
const [rx2, ry2] = toFrame(move(centre, sunward, -INSIDE));

export const LIGHT_DIAGRAM = {
  viewBox: [x0, y0, width, height].map(r2).join(" "),
  aspect: width / height,
  house: ring(house),
  pool: box(pool),
  water: water(waterRect, 0.25) + box(poolStep),
  glass: line(g0, g1),
  arc: arc(arcFrom, arcTo, RADIUS),
  rays,
  // The rays fade in from the sun, are strongest at the glass and fade into
  // the room: a gradient along them (in the drawing's units).
  gradient: { x1: r2(rx1), y1: r2(ry1), x2: r2(rx2), y2: r2(ry2), glass: outside / (outside + INSIDE) },
  // Where the rays show: outside the house, and inside the living room.
  clip: box([-1e3, 1e3, -1e3, 1e3]) + ring(house) + ring(living),
  sun: { cx: r2(sx), cy: r2(sy), r: SUN },
  origin: `${r2(cx)} ${r2(cy)}`, // the sun turns about the glass
  trail: TRAIL,
  label: shareOf(move(centre, sunward, RADIUS + 4 * SUN)), // the azimuth, beyond the halo
};
