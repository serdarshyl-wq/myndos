import plans from "@/lib/plans/plans.json";
import summary from "@/lib/plans/summary.json";
import {
  box,
  corners,
  doorSwing,
  hostWall,
  line,
  openingMarks,
  railing,
  ring,
  roomAt,
  share,
  slats,
  water,
  FRAME,
  VIEW_BOX,
  stairLines,
  wallPieces,
  type Door,
  type Opening,
  type Point,
  type Rect,
  type Stair,
} from "@/lib/planGeometry";

// The villa's three plans, drawn from docs/plans/plans.json (copied to
// lib/plans by scripts/copy-assets.mjs) as SVG path data in one frame, so
// they sit on one another. Built on the server; only the paths reach the page.

// A surface: an opaque mix of obsidian into bone, `tint` per cent.
export type PlanFill = { d: string; tint: number };
// What the room list names: lit when it or its row is hovered or focused.
// n: its number in the list (the plan shows it where the name does not fit).
// label: where its name is centred (shares of the frame) and the room it has
// there, in metres. under: on the ground, drawn under the floor's own
// surfaces (the roofs over it).
export type PlanItem = {
  id: string;
  name: string;
  m2: number;
  n: number;
  d: string;
  label: { at: Point; width: number; height: number };
  evenOdd?: boolean;
  under?: boolean;
};
export type PlanBase = typeof PLAN_BASE;
export type PlanFloor = {
  id: "ground" | "upper" | "roof";
  label: string;
  fills: PlanFill[];
  items: PlanItem[];
  details: string; // thin lines: glass, stairs, leaves, railings, furniture
  faint: string; // lighter lines: door swings, reed slats, kitchen fittings
  dashed: string; // what is overhead
  walls: string; // outside walls, filled
  partitions: string; // inside walls, posts, solid doors, filled
};

type Wall = { id: string; kind: string; rect: Rect };
type Room = { id: string; name: string; polygon: Point[]; net_m2: number; label: Point | null };
type FloorData = { walls: Wall[]; doors: Door[]; openings: string[]; rooms: Room[] };
type Layer = Record<string, unknown>;

const data = plans as unknown as {
  north: { facade_bearings_deg: Record<"front" | "back" | "west" | "east", number> };
  masses: { id: string; footprint: Point[] }[];
  openings: (Opening & { id: string })[];
  floors: (Partial<FloorData> & { id: string; layers: Record<string, Layer & Layer[]> })[];
};
const floor = (id: string) => data.floors.find((f) => f.id === id)!;
const layer = <T,>(floorId: string, name: string) => floor(floorId).layers[name] as unknown as T;
const mass = (id: string): Rect => {
  const xs = data.masses.find((m) => m.id === id)!.footprint.map(([x]) => x);
  const ys = data.masses.find((m) => m.id === id)!.footprint.map(([, y]) => y);
  return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
};

const [wing, garage, main, tower, upper] = ["GF_wing", "GF_garage", "GF_main", "tower", "UF"].map(mass);
const pool = layer<{ water: { rect: Rect }; inner: Point[]; entry_step: { rect: Rect }; catch_basin: { rect: Rect }; coping: { rect: Rect } }>("ground", "pool");
const decks = layer<{ decks: { id: string; rect: Rect }[]; planter: { rect: Rect } }>("ground", "pool_terrace");
const court = layer<{ rect: Rect; walls: { rect: Rect }[] }>("ground", "entry_court");
const pergola = layer<{ canopy: { rect: Rect }; posts: { rect: Rect }[]; shaded_terrace: Point[] }>("ground", "pergola");
const terrace = layer<{ polygon: Point[]; glass_railing: Rect[] }>("roof", "upper_terrace");
const step = layer<{ polygon: Point[] }>("roof", "terrace_step");
const roofs = layer<{
  upper_floor_roof: { inner: Point[] };
  tower_roof: { inner: Point[] };
  ground_floor_roof_ledge: { rect: Point[]; parapet: Rect };
  chimney: { rect: Rect };
}>("roof", "roofs");
const lounge = layer<{ l_bench: { back_upstands: Rect[]; seats: Rect[] }; fire_table: { rect: Rect } }>("roof", "roof_lounge");
const fittings = layer<Record<"side_counter" | "island" | "scullery_counter", { rect: Rect }>>("ground", "kitchen_fittings");

const deck = (id: string) => decks.decks.find((d) => d.id === id)!.rect;
const [deckMain, deckWest, deckEast] = ["deck_main", "deck_west", "deck_east"].map(deck);
const [cx0, cx1, cy0, cy1] = court.rect;
const DECK_OUTLINE: Point[] = [
  [deckWest[0], deckWest[2]], [deckWest[1], deckWest[2]], [deckWest[1], deckMain[2]], [deckEast[0], deckMain[2]],
  [deckEast[0], deckEast[2]], [deckEast[1], deckEast[2]], [deckMain[1], deckMain[3]], [deckMain[0], deckMain[3]],
];
// The ground floor's outline: the house's footprint on the terrace.
const HOUSE: Point[] = [
  [wing[0], wing[2]], [wing[1], wing[2]], [wing[1], main[2]], [main[1], main[2]], [main[1], main[3]],
  [tower[1], main[3]], [tower[1], tower[3]], [tower[0], tower[3]], [tower[0], garage[3]], [garage[0], garage[3]],
];
const COURT: Point[] = [
  [cx0, cy0], [tower[0], cy0], [tower[0], tower[3]], [tower[1], tower[3]], [tower[1], cy0], [cx1, cy0], [cx1, cy1], [cx0, cy1],
];
const bounds = (points: Point[]): Rect => {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
};

// A listed room or area: its outline (one or more rings) and where its name
// goes (the plan's own label point, else `at`).
const item = (
  id: string,
  name: string,
  m2: number,
  n: number,
  rings: Point[][],
  at: Point,
  extra?: Pick<PlanItem, "evenOdd" | "under">,
): PlanItem => ({
  id,
  name,
  m2,
  n,
  d: rings.map(ring).join(""),
  label: { at: share(at), ...roomAt(rings, at) },
  ...extra,
});

// The ground around the house, under every floor: terrace, court and pool;
// and the frame (scale: the share of its width that is 5 m). The water is
// bone with thin lines along it, the step at its head clear; the infinity
// edge one line.
export const PLAN_BASE = {
  viewBox: VIEW_BOX,
  aspect: (FRAME.x1 - FRAME.x0) / (FRAME.y1 - FRAME.y0),
  scale: 5 / (FRAME.x1 - FRAME.x0),
  fills: [
    { d: ring(DECK_OUTLINE) + box(court.rect), tint: 5 },
    { d: court.walls.map((w) => box(w.rect)).join(""), tint: 30 },
    { d: box(decks.planter.rect), tint: 12 },
    { d: box(pool.coping.rect), tint: 9 },
    { d: box(pool.water.rect), tint: 0 },
    { d: box(pool.catch_basin.rect), tint: 14 },
  ] satisfies PlanFill[],
  faint:
    water([pool.water.rect[0], pool.entry_step.rect[0], pool.inner[0][1], pool.water.rect[3]], 0.25) +
    box(pool.entry_step.rect),
  details: line([pool.water.rect[0], pool.inner[0][1]], [pool.water.rect[1], pool.inner[0][1]]),
};

// Walls with their openings cut, the glass and doors in them, the rooms.
function interior(id: "ground" | "upper") {
  const { walls = [], doors = [], openings = [], rooms = [] } = floor(id);
  const solid = walls.filter((w) => w.kind !== "partition");
  const cuts = new Map<Wall, [number, number][]>(walls.map((w) => [w, []]));
  const details: string[] = [];
  const faint: string[] = [];
  const bars: string[] = [];
  for (const o of data.openings.filter((o) => openings.includes(o.id))) {
    const host = hostWall(o, solid);
    if (!host) continue;
    cuts.get(host)!.push([o.from, o.to]);
    const marks = openingMarks(o, host.rect);
    details.push(marks.lines);
    bars.push(marks.solid);
  }
  for (const d of doors) {
    const host = walls.find((w) => w.id === d.wall)!;
    cuts.get(host)!.push([d.from, d.to]);
    const swing = doorSwing(d, host.rect);
    if (swing) {
      details.push(swing.leaf);
      faint.push(swing.arc);
    }
  }
  const pieces = (kind: (w: Wall) => boolean) =>
    walls.filter(kind).flatMap((w) => wallPieces(w.rect, cuts.get(w)!)).map(box).join("");
  const [stair] = floor(id).layers.stairs as unknown as (Stair & { bottom_landing: Point[] })[];
  details.push(stairLines(stair));
  // The stair has no label point: its name goes on the landing at its foot.
  const [sx0, sx1, ly0, ly1] = [...bounds(stair.winders).slice(0, 2), ...bounds(stair.bottom_landing).slice(2)];
  const landing: Point = [(sx0 + sx1) / 2, (ly0 + ly1) / 2];
  // The kitchen's point is beside its island; its name goes in front of the
  // island and the counter instead, where it has the kitchen's whole width.
  const front = (r: Room): Point => {
    const [x0, x1, y0] = bounds(r.polygon);
    return [(x0 + x1) / 2, (y0 + Math.min(fittings.island.rect[2], fittings.side_counter.rect[2])) / 2];
  };
  const at = (r: Room) => (r.id === "kitchen" ? front(r) : (r.label ?? landing));
  return {
    rooms: { d: rooms.map((r) => ring(r.polygon)).join(""), tint: 0 },
    items: rooms.map((r, i) => item(r.id, r.name, r.net_m2, i + 1, [r.polygon], at(r))),
    details: details.join(""),
    faint: faint.join(""),
    walls: pieces((w) => w.kind !== "partition"),
    partitions: pieces((w) => w.kind === "partition") + bars.join(""),
  };
}

// The roof of the living wing and garage (the upper terrace, inside its
// parapet), the +3.60 step beside it and the ledge along the sea facade.
const lowRoofs: PlanFill[] = [
  { d: box([wing[0], wing[1], wing[2], garage[3]]) + box(roofs.ground_floor_roof_ledge.parapet), tint: 35 },
  { d: ring(terrace.polygon) + ring(step.polygon) + ring(roofs.ground_floor_roof_ledge.rect), tint: 9 },
  { d: box(pergola.canopy.rect), tint: 7 },
];
const glass = terrace.glass_railing.map(railing).join("");

const ground = interior("ground");
const first = interior("upper");
const area = (m2: number) => Math.round(m2 * 100) / 100;
const terraces = summary.terraces_m2;

export const PLAN_FLOORS: PlanFloor[] = [
  {
    id: "ground",
    label: "Ground floor",
    fills: [{ d: ring(pergola.shaded_terrace), tint: 8 }, ground.rooms],
    items: ground.items,
    details: ground.details,
    faint: ground.faint + [fittings.side_counter, fittings.island, fittings.scullery_counter].map((f) => box(f.rect)).join(""),
    dashed: box(pergola.canopy.rect),
    walls: ground.walls,
    partitions: ground.partitions + pergola.posts.map((p) => box(p.rect)).join(""),
  },
  {
    id: "upper",
    label: "Upper floor",
    fills: [...lowRoofs, first.rooms],
    items: first.items,
    details: first.details + glass,
    faint: first.faint + slats(pergola.canopy.rect),
    dashed: "",
    walls: first.walls,
    partitions: first.partitions,
  },
  {
    id: "roof",
    label: "Roof & terraces",
    fills: [
      ...lowRoofs,
      { d: box(upper) + box(tower), tint: 35 },
      { d: ring(roofs.upper_floor_roof.inner), tint: 16 },
      { d: ring(roofs.tower_roof.inner), tint: 22 },
      { d: lounge.l_bench.back_upstands.map(box).join(""), tint: 22 },
      { d: lounge.l_bench.seats.map(box).join(""), tint: 13 },
      { d: box(lounge.fire_table.rect), tint: 30 },
      { d: box(roofs.chimney.rect), tint: 60 },
    ],
    // Name points: the terrace above its lounge, the deck east of the
    // pergola, the court clear of the roof over it, the middle of the pool.
    items: [
      item("roof_terrace", "Roof terrace", area(terraces.upper_terrace_plus_3_30), 1, [terrace.polygon], [-6.4, 7.4]),
      item("terrace_step", "Terrace step", area(terraces.terrace_step_plus_3_60), 2, [step.polygon], [-2.65, 5.1]),
      item("pool_terrace", "Pool terrace", area(terraces.pool_terrace_paving_0_00), 3, [DECK_OUTLINE, HOUSE], [8, -4.4], {
        evenOdd: true,
        under: true,
      }),
      item("entry_court", "Entry court", area(terraces.entry_court_0_00), 4, [COURT], [0, 15.2], { under: true }),
      item("pool", "Pool", summary.pool.water_area_m2, 5, [corners(bounds(pool.inner))], [-4.5, -9.4], { under: true }),
    ],
    details: glass + [...lounge.l_bench.back_upstands, ...lounge.l_bench.seats, lounge.fire_table.rect].map(box).join(""),
    faint: slats(pergola.canopy.rect),
    dashed: "",
    walls: "",
    partitions: "",
  },
];

// What the light diagram (lib/lightDiagram.ts) draws from the plan: the
// house's outline, the living room and its sea glass (along the middle of its
// wall), the pool, and the bearings the facades face.
const livingGlass = data.openings.find((o) => o.id === "GF_living_front")!;
const glassWall = hostWall(livingGlass, (floor("ground").walls ?? []).filter((w) => w.kind !== "partition"))!;
const glassY = (glassWall.rect[2] + glassWall.rect[3]) / 2;
export const PLAN_SHAPES = {
  house: HOUSE,
  living: floor("ground").rooms!.find((r) => r.id === "living")!.polygon,
  glass: [[livingGlass.from, glassY], [livingGlass.to, glassY]] as [Point, Point],
  pool: bounds(pool.inner),
  water: [pool.water.rect[0], pool.entry_step.rect[0], pool.inner[0][1], pool.water.rect[3]] as Rect,
  step: pool.entry_step.rect,
  bearings: data.north.facade_bearings_deg,
};
