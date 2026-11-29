// Drawing helpers for the floor plans (lib/floorPlans.ts): villa-local metres
// (+x along the sea facade, west to east; -y = the sea) turned into SVG path
// data in metres, y flipped so the sea is at the bottom. Coordinates are
// rounded to the centimetre: the paths carry no more points than the plan has.

export type Point = [number, number];
export type Rect = [number, number, number, number]; // x0, x1, y0, y1

// The drawing's frame, the same for every floor so they sit on one another:
// the whole platform, the entry court and its walls, with a margin.
export const FRAME = { x0: -14, x1: 13.4, y0: -12.4, y1: 18 };
export const VIEW_BOX = `0 0 ${FRAME.x1 - FRAME.x0} ${FRAME.y1 - FRAME.y0}`;

const n = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};
// A point in the drawing's own units (metres from the frame's top left).
export const toFrame = ([x, y]: Point): Point => [x - FRAME.x0, FRAME.y1 - y];
const at = (p: Point) => toFrame(p).map(n).join(" ");

export const ring = (points: Point[]) => `M${points.map(at).join(" ")}Z`;
export const line = (a: Point, b: Point) => `M${at(a)} ${at(b)}`;
// A circular arc of radius r from a to b, turning clockwise as drawn.
export const arc = (a: Point, b: Point, r: number) => `M${at(a)}A${n(r)} ${n(r)} 0 0 1 ${at(b)}`;
export const corners = ([x0, x1, y0, y1]: Rect): Point[] => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1],
];
export const box = (r: Rect) => ring(corners(r));

const EPS = 1e-3;
const horizontal = ([x0, x1, y0, y1]: Rect) => x1 - x0 >= y1 - y0;

// A wall's rectangle less the spans cut for its openings ([from, to] along
// its long side).
export function wallPieces(rect: Rect, cuts: [number, number][]): Rect[] {
  const [x0, x1, y0, y1] = rect;
  const along = horizontal(rect);
  let spans: [number, number][] = [along ? [x0, x1] : [y0, y1]];
  for (const [from, to] of cuts) {
    spans = spans.flatMap(([s, e]): [number, number][] =>
      to <= s || from >= e
        ? [[s, e]]
        : ([[s, from], [to, e]] as [number, number][]).filter(([p, q]) => q - p > EPS),
    );
  }
  return spans.map(([s, e]) => (along ? [s, e, y0, y1] : [x0, x1, s, e]));
}

export type Opening = {
  wall: string; // front, back, east, west
  along: "x" | "y";
  start: Point;
  from: number;
  to: number;
  kind: string; // door, window
  type: string;
  leaves: number;
};

// The wall an outside opening sits in: the one whose outer face runs through
// its start point and covers its span.
export function hostWall<W extends { rect: Rect }>(o: Opening, walls: W[]) {
  return walls.find(({ rect: [x0, x1, y0, y1] }) => {
    const [x, y] = o.start;
    return o.along === "x"
      ? Math.abs(y - (o.wall === "front" ? y0 : y1)) < EPS && o.from >= x0 - EPS && o.to <= x1 + EPS
      : Math.abs(x - (o.wall === "west" ? x0 : x1)) < EPS && o.from >= y0 - EPS && o.to <= y1 + EPS;
  });
}

// What fills an outside opening: glass as two lines in the wall's middle
// (sliding doors: a little further apart, a tick between leaves), jambs
// across the wall at both ends. A solid door is a thin bar instead (solid).
export function openingMarks(o: Opening, [x0, x1, y0, y1]: Rect) {
  const along = o.along === "x";
  const mid = along ? (y0 + y1) / 2 : (x0 + x1) / 2;
  const pt = (a: number, c: number): Point => (along ? [a, c] : [c, a]);
  const lines: string[] = [];
  if (o.type.startsWith("solid")) {
    const bar: Rect = along ? [o.from, o.to, mid - 0.03, mid + 0.03] : [mid - 0.03, mid + 0.03, o.from, o.to];
    return { lines: "", solid: box(bar) };
  }
  const gap = o.kind === "door" ? 0.05 : 0.04;
  for (const c of [mid - gap, mid + gap]) lines.push(line(pt(o.from, c), pt(o.to, c)));
  if (o.kind === "door") {
    for (let k = 1; k < o.leaves; k++) {
      const a = o.from + ((o.to - o.from) * k) / o.leaves;
      lines.push(line(pt(a, mid - 0.1), pt(a, mid + 0.1)));
    }
  }
  const [lo, hi] = along ? [y0, y1] : [x0, x1];
  for (const a of [o.from, o.to]) lines.push(line(pt(a, lo), pt(a, hi)));
  return { lines: lines.join(""), solid: "" };
}

export type Door = { wall: string; from: number; to: number; opens: string | null; hinge: string | null; kind: string };

// An inside door: its leaf, open square to the wall on the side it opens
// to, and the arc its edge sweeps back to the far jamb.
export function doorSwing(d: Door, rect: Rect) {
  if (d.kind === "opening" || !d.opens) return null;
  const [x0, x1, y0, y1] = rect;
  const along = horizontal(rect);
  const width = d.to - d.from;
  const s = d.opens.startsWith("+") ? 1 : -1;
  const face = along ? (s > 0 ? y1 : y0) : s > 0 ? x1 : x0;
  const [h, f] = d.hinge === "low" ? [d.from, d.to] : [d.to, d.from];
  const pt = (a: number, c: number): Point => (along ? [a, c] : [c, a]);
  const hinge = pt(h, face);
  const edge = pt(h, face + s * width);
  const far = pt(f, face);
  // Sweep flag from the turn hinge -> edge -> far jamb, in SVG axes (y down).
  const [ex, ey] = [edge[0] - hinge[0], -(edge[1] - hinge[1])];
  const [fx, fy] = [far[0] - hinge[0], -(far[1] - hinge[1])];
  const sweep = ex * fy - ey * fx > 0 ? 1 : 0;
  return {
    leaf: line(hinge, edge),
    arc: `M${at(edge)}A${n(width)} ${n(width)} 0 0 ${sweep} ${at(far)}`,
  };
}

export type Stair = {
  winders: Point[];
  treads_1: number[];
  treads_2: number[];
  winder_centre: Point;
  winder_angles_deg: number[];
};

// The tower stair: the treads of both flights either side of the spine, and
// the winders fanning round the turn.
export function stairLines(s: Stair) {
  const xs = s.winders.map(([x]) => x);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const top = Math.max(...s.winders.map(([, y]) => y));
  const [cx, cy] = s.winder_centre;
  const [low, high] = [Math.min(...s.treads_1), Math.max(...s.treads_1)];
  const out = [line([cx - 0.05, low], [cx - 0.05, high]), line([cx + 0.05, low], [cx + 0.05, high])];
  for (const y of s.treads_1) out.push(line([cx + 0.05, y], [right, y]));
  for (const y of s.treads_2) out.push(line([left, y], [cx - 0.05, y]));
  for (const deg of s.winder_angles_deg) {
    const t = (deg * Math.PI) / 180;
    const [dx, dy] = [Math.cos(t), Math.sin(t)];
    const k = Math.min(Math.abs(dx) > 1e-6 ? (right - left) / 2 / Math.abs(dx) : 99, dy > 1e-6 ? (top - cy) / dy : 99);
    out.push(line([cx + dx * 0.05, cy + dy * 0.05], [cx + dx * k, cy + dy * k]));
  }
  return out.join("");
}

// Where a point lies in the frame, as shares of its width and height from
// its top left (for what is laid over the drawing in HTML).
export const share = ([x, y]: Point): Point => [
  (x - FRAME.x0) / (FRAME.x1 - FRAME.x0),
  (FRAME.y1 - y) / (FRAME.y1 - FRAME.y0),
];

// How long a line through p, along x (axis 0) or y (1), stays inside the
// rings either side of p: twice the nearer side, the room a label centred
// on p has along that axis.
function spanAt(rings: Point[][], p: Point, axis: 0 | 1) {
  const other = axis === 0 ? 1 : 0;
  const cuts: number[] = [];
  for (const points of rings) {
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      if (a[other] <= p[other] === b[other] <= p[other]) return;
      const t = (p[other] - a[other]) / (b[other] - a[other]);
      cuts.push(a[axis] + t * (b[axis] - a[axis]));
    });
  }
  const before = Math.max(...cuts.filter((c) => c <= p[axis]));
  const after = Math.min(...cuts.filter((c) => c >= p[axis]));
  return 2 * Math.min(p[axis] - before, after - p[axis]);
}

export const roomAt = (rings: Point[][], p: Point) => ({
  width: spanAt(rings, p, 0),
  height: spanAt(rings, p, 1),
});

// Water: thin lines along a pool, every `gap` m.
export function water([x0, x1, y0, y1]: Rect, gap: number) {
  const out: string[] = [];
  for (let y = y0 + gap; y < y1 - gap / 4; y += gap) out.push(line([x0, y], [x1, y]));
  return out.join("");
}

// Reed slats across a pergola canopy, every 0.3 m.
export function slats([x0, x1, y0, y1]: Rect) {
  const out: string[] = [];
  for (let x = x0 + 0.08; x < x1 - 0.05; x += 0.3) out.push(line([x, y0], [x, y1]));
  return out.join("");
}

// A thin glass railing (a rectangle a few centimetres wide) as one line.
export function railing([x0, x1, y0, y1]: Rect) {
  return x1 - x0 >= y1 - y0
    ? line([x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2])
    : line([(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]);
}
