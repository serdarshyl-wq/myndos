import sitePlan from "@/lib/sitePlan.json";

// The 24 villas: the one source the site plan, the cards and the detail panel
// read. There is no price anywhere; where one is asked for, the site says
// "Price on request".
export type VillaStatus = "available" | "reserved" | "sold";

export type Villa = {
  id: number; // 1-24, as numbered on the site plan
  row: number; // 1 = the lowest terrace, nearest the sea
  plot: number; // m²
  status: VillaStatus;
};

// Plot sizes in m², villa 1 first. Every plot is drawn 30 x 40 m in the
// scene; these are the sales figures (HANDOFF: 1,050-1,480 m²), larger on the
// lower terraces.
const PLOTS = [
  1420, 1380, 1460, 1350, 1480, 1400, 1440, 1370, // row 1
  1260, 1300, 1220, 1340, 1280, 1240, 1310, 1230, // row 2
  1120, 1080, 1160, 1050, 1190, 1100, 1140, 1070, // row 3
];
const SOLD = [4, 5, 12, 13];
const RESERVED = [3, 6, 11, 14, 20, 21];

export const VILLAS: Villa[] = sitePlan.plots.map(({ id, row }) => ({
  id,
  row,
  plot: PLOTS[id - 1],
  status: SOLD.includes(id) ? "sold" : RESERVED.includes(id) ? "reserved" : "available",
}));

// Each row's view height, metres above the sea.
export const ROW_ELEVATION: Record<number, number> = { 1: 21.6, 2: 36.6, 3: 51.6 };
export const elevation = (row: number) => `${ROW_ELEVATION[row]} m above sea`;

// Each row's distance to the sea in metres; null until given.
export const SEA_DISTANCE: Record<number, number | null> = {
  1: 80,
  2: null, // TODO: copy
  3: null, // TODO: copy
};

// What every villa shares: said once (above the list, in the detail panel)
// instead of on each villa.
export const VILLA_SHARED = [
  { label: "Bedrooms", value: "—" }, // TODO: copy
  { label: "Built area", value: "—" }, // TODO: copy
  { label: "Pool", value: "—" }, // TODO: copy
];

export const STATUS_LABEL: Record<VillaStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

export const PRICE_ON_REQUEST = "Price on request";

export const villaNumber = (id: number) => String(id).padStart(2, "0");
export const plotSize = (m2: number) => `${m2.toLocaleString("en-US")} m²`;

// "Villa 7, 1,240 m², available": what a screen reader hears for a plot.
export const villaLabel = ({ id, plot, status }: Villa) =>
  `Villa ${id}, ${plotSize(plot)}, ${STATUS_LABEL[status].toLowerCase()}`;

export const tally = () =>
  VILLAS.reduce(
    (count, { status }) => ({ ...count, [status]: count[status] + 1 }),
    { available: 0, reserved: 0, sold: 0 } as Record<VillaStatus, number>,
  );

// The villa before / after `id` in `list` (the filtered, sorted one), round
// it; from a villa outside it, its first / last.
export function stepIn(list: Villa[], id: number, step: 1 | -1) {
  if (!list.length) return id;
  const at = list.findIndex((villa) => villa.id === id);
  if (at === -1) return list[step === 1 ? 0 : list.length - 1].id;
  return list[(at + step + list.length) % list.length].id;
}
