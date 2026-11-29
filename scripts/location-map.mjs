// Draws the Location page's map once, from OpenStreetMap's coastline
// (natural=coastline ways, © OpenStreetMap contributors, ODbL): the ways are
// joined end to end, cut to the map's frame and closed along it into land
// polygons (OSM keeps the land on the left of a coastline), projected to
// kilometres and simplified; islets under MIN_ISLAND are left out. Out:
// lib/locationMap.json: the land (filled, its edge drawn as the coast; the
// map fades out before the frame, so the land's closing along the frame is
// not seen), the places, the two labels on the sea and the island, and two
// symbolic arcs from Gümüşlük.
//   node scripts/location-map.mjs [Overpass JSON]
// Without a file the ways are fetched from the Overpass API.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OVERPASS = "https://overpass-api.de/api/interpreter";
const QUERY = '[out:json][timeout:180];way["natural"="coastline"](36.6,26.8,37.42,27.9);out geom;';

// The map's frame (degrees): the peninsula, the north of Kos, the airport.
const BOX = { west: 26.92, east: 27.78, south: 36.7, north: 37.32 };
const TOLERANCE = 0.05; // km: points closer than this to the line are dropped
const MIN_ISLAND = 0.15; // km², smaller islets are left out
const KM_LAT = 110.57;
const KM_LON = 111.32 * Math.cos((((BOX.north + BOX.south) / 2) * Math.PI) / 180);
const W = (BOX.east - BOX.west) * KM_LON;
const H = (BOX.north - BOX.south) * KM_LAT;
const P = 2 * (W + H); // the frame's perimeter

const PLACES = {
  gumusluk: [37.054, 27.237],
  bodrum: [37.034, 27.43],
  airport: [37.251, 27.664],
};
// Where the faint names of the sea and of Kos stand.
const AREAS = { aegean: [37.21, 27.1], kos: [36.86, 27.17] };
const ARC = 0.18; // how far an arc bows, as a share of its length

// Kilometres from the frame's bottom left, y up (the land stays on the left).
const project = ([lon, lat]) => [(lon - BOX.west) * KM_LON, (lat - BOX.south) * KM_LAT];

// The ways joined end to end (by node) into chains.
function chains(ways) {
  const all = ways.map((w) => ({ nodes: [...w.nodes], points: w.geometry.map(({ lon, lat }) => project([lon, lat])) }));
  const byFirst = new Map(all.map((c) => [c.nodes[0], c]));
  const gone = new Set();
  for (const chain of all) {
    if (gone.has(chain)) continue;
    let next = byFirst.get(chain.nodes.at(-1));
    while (next && next !== chain && !gone.has(next)) {
      chain.nodes.push(...next.nodes.slice(1));
      chain.points.push(...next.points.slice(1));
      gone.add(next);
      next = byFirst.get(chain.nodes.at(-1));
    }
  }
  return all.filter((c) => !gone.has(c)).map((c) => ({ points: c.points, closed: c.nodes[0] === c.nodes.at(-1) }));
}

// A segment cut to the frame (Liang-Barsky): the share of it inside, or null.
function cut(p, q) {
  let [t0, t1] = [0, 1];
  const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
  for (const [d, room] of [[-dx, p[0]], [dx, W - p[0]], [-dy, p[1]], [dy, H - p[1]]]) {
    if (d === 0) {
      if (room < 0) return null;
      continue;
    }
    const r = room / d;
    if (d < 0) {
      if (r > t1) return null;
      t0 = Math.max(t0, r);
    } else {
      if (r < t0) return null;
      t1 = Math.min(t1, r);
    }
  }
  return [t0, t1];
}
const at = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

// A chain cut into the pieces inside the frame; `open`: the ends on the
// frame's edge (the others are islands wholly inside, or broken data).
function pieces({ points, closed }) {
  const out = [];
  let piece = null;
  for (let i = 0; i < points.length - 1; i++) {
    const [p, q] = [points[i], points[i + 1]];
    const span = cut(p, q);
    if (!span) continue;
    if (span[0] > 0 || !piece) {
      piece = { points: [at(p, q, span[0])], enters: span[0] > 0 };
      out.push(piece);
    }
    piece.points.push(at(p, q, span[1]));
    if (span[1] < 1) {
      piece.leaves = true;
      piece = null;
    }
  }
  // A closed ring cut open: its first and last pieces are one.
  if (closed && out.length > 1 && !out[0].enters && !out.at(-1).leaves) {
    const [first, last] = [out.shift(), out.pop()];
    out.unshift({ points: [...last.points, ...first.points.slice(1)], enters: last.enters, leaves: first.leaves });
  }
  return out.map((p) => ({ ...p, open: Boolean(p.enters && p.leaves) }));
}

// Douglas-Peucker; a closed ring measures from its end point.
function simplify(points) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy);
  const distance = ([x, y]) =>
    len ? Math.abs(dy * x - dx * y + b[0] * a[1] - b[1] * a[0]) / len : Math.hypot(x - a[0], y - a[1]);
  let [far, index] = [0, 0];
  for (let i = 1; i < points.length - 1; i++) {
    const d = distance(points[i]);
    if (d > far) [far, index] = [d, i];
  }
  if (far <= TOLERANCE) return [a, b];
  return [...simplify(points.slice(0, index + 1)).slice(0, -1), ...simplify(points.slice(index))];
}

// Where a point on the frame's edge lies along it, anticlockwise from the
// bottom left corner.
function along([x, y]) {
  const e = 1e-6 * P;
  if (Math.abs(y) < e) return x;
  if (Math.abs(x - W) < e) return W + y;
  if (Math.abs(y - H) < e) return W + H + (W - x);
  return 2 * W + H + (H - y);
}
const CORNERS = [
  [W, [W, 0]],
  [W + H, [W, H]],
  [2 * W + H, [0, H]],
  [P, [0, 0]],
];

// The open pieces closed into land: from where one leaves the frame, along
// the edge anticlockwise (the land on the left) to where the next comes in.
function close(open) {
  const rings = [];
  const used = new Set();
  for (const start of open) {
    if (used.has(start)) continue;
    const ring = [];
    let piece = start;
    for (let guard = 0; guard <= open.length; guard++) {
      used.add(piece);
      ring.push(...piece.points);
      const out = along(piece.points.at(-1));
      const gap = (p) => (along(p.points[0]) - out + P) % P;
      const next = open.filter((p) => p === start || !used.has(p)).sort((a, b) => gap(a) - gap(b))[0];
      const corners = CORNERS.map(([t, c]) => [(t - out + P) % P, c])
        .filter(([d]) => d > 0 && d < gap(next))
        .sort((a, b) => a[0] - b[0]);
      ring.push(...corners.map(([, c]) => c));
      if (next === start) break;
      piece = next;
    }
    rings.push(ring);
  }
  return rings;
}

// SVG path data, y down, to the 100 m.
const n = (v) => String(Math.round(v * 10) / 10);
const xy = ([x, y]) => `${n(x)} ${n(H - y)}`;
const line = (points) => `M${points.map(xy).join(" ")}`;
const share = ([lat, lon]) => {
  const [x, y] = project([lon, lat]);
  return { x: x / W, y: (H - y) / H };
};

// A symbolic arc from a to b, bowing to the left of the way (north, for a
// way east): a quadratic curve.
function arc(from, to) {
  const [a, b] = [project([from[1], from[0]]), project([to[1], to[0]])];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const c = [(a[0] + b[0]) / 2 - dy * ARC, (a[1] + b[1]) / 2 + dx * ARC];
  return `M${xy(a)}Q${xy(c)} ${xy(b)}`;
}

const source = process.argv[2]
  ? await readFile(process.argv[2], "utf8")
  : await (await fetch(OVERPASS, { method: "POST", body: new URLSearchParams({ data: QUERY }) })).text();
const ways = JSON.parse(source).elements.filter((e) => e.type === "way" && e.geometry);
const cutUp = chains(ways)
  .flatMap(pieces)
  .map((p) => ({ ...p, points: simplify(p.points) }));
const open = cutUp.filter((p) => p.open);
// An island's area (shoelace).
const area = (ring) => Math.abs(ring.reduce((s, [x, y], i) => s + x * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * y, 0)) / 2;
const islands = cutUp.filter((p) => !p.enters && !p.leaves && p.points.length > 3 && area(p.points) >= MIN_ISLAND);
const land = [...close(open), ...islands.map((p) => p.points)];

const map = {
  source: "© OpenStreetMap contributors (ODbL), natural=coastline; scripts/location-map.mjs",
  viewBox: `0 0 ${n(W)} ${n(H)}`,
  aspect: W / H,
  land: land.map((ring) => `${line(ring)}Z`).join(""),
  places: Object.fromEntries(Object.entries(PLACES).map(([id, p]) => [id, share(p)])),
  areas: Object.fromEntries(Object.entries(AREAS).map(([id, p]) => [id, share(p)])),
  routes: { bodrum: arc(PLACES.gumusluk, PLACES.bodrum), airport: arc(PLACES.gumusluk, PLACES.airport) },
};
const json = `${JSON.stringify(map, null, 2)}\n`;
await writeFile(path.join(site, "lib/locationMap.json"), json);
const points = cutUp.reduce((s, p) => s + p.points.length, 0);
console.log(
  `${ways.length} ways, ${open.length} pieces across the frame, ${islands.length} islands inside, ${points} points; ` +
    `land ${(map.land.length / 1024).toFixed(1)} KB, ` +
    `lib/locationMap.json ${(json.length / 1024).toFixed(1)} KB`,
);
