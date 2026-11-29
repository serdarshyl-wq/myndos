import plans from "@/lib/plans/plans.json";
import summary from "@/lib/plans/summary.json";
import {
  box,
  doorSwing,
  hostWall,
  line,
  openingMarks,
  railing,
  ring,
  slats,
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
// under: on the ground, drawn under the floor's own surfaces (the roofs over it).
export type PlanItem = { id: string; name: string; m2: number; d: string; evenOdd?: boolean; under?: boolean };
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
type Room = { id: string; name: string; polygon: Point[]; net_m2: number };
type FloorData = { walls: Wall[]; doors: Door[]; openings: string[]; rooms: Room[] };
type Layer = Record<string, unknown>;

const data = plans as unknown as {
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

// The ground around the house, under every floor: terrace, court and pool;
// and the frame (scale: the share of its width that is 5 m).
export const PLAN_BASE = {
  viewBox: VIEW_BOX,
  aspect: (FRAME.x1 - FRAME.x0) / (FRAME.y1 - FRAME.y0),
  scale: 5 / (FRAME.x1 - FRAME.x0),
  fills: [
    { d: ring(DECK_OUTLINE) + box(court.rect), tint: 5 },
    { d: court.walls.map((w) => box(w.rect)).join(""), tint: 30 },
    { d: box(decks.planter.rect), tint: 12 },
    { d: box(pool.coping.rect), tint: 9 },
    { d: box(pool.water.rect), tint: 15 },
    { d: box(pool.entry_step.rect) + box(pool.catch_basin.rect), tint: 21 },
  ] satisfies PlanFill[],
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
  const [stair] = floor(id).layers.stairs as unknown as Stair[];
  details.push(stairLines(stair));
  return {
    rooms: { d: rooms.map((r) => ring(r.polygon)).join(""), tint: 0 },
    items: rooms.map((r) => ({ id: r.id, name: r.name, m2: r.net_m2, d: ring(r.polygon) })),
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
    items: [
      { id: "roof_terrace", name: "Roof terrace", m2: area(summary.terraces_m2.upper_terrace_plus_3_30), d: ring(terrace.polygon) },
      { id: "terrace_step", name: "Terrace step", m2: area(summary.terraces_m2.terrace_step_plus_3_60), d: ring(step.polygon) },
      {
        id: "pool_terrace",
        name: "Pool terrace",
        m2: area(summary.terraces_m2.pool_terrace_paving_0_00),
        d: ring(DECK_OUTLINE) + ring(HOUSE),
        evenOdd: true,
        under: true,
      },
      { id: "entry_court", name: "Entry court", m2: area(summary.terraces_m2.entry_court_0_00), d: ring(COURT), under: true },
      { id: "pool", name: "Pool", m2: summary.pool.water_area_m2, d: box(bounds(pool.inner)), under: true },
    ],
    details: glass + [...lounge.l_bench.back_upstands, ...lounge.l_bench.seats, lounge.fire_table.rect].map(box).join(""),
    faint: slats(pergola.canopy.rect),
    dashed: "",
    walls: "",
    partitions: "",
  },
];
