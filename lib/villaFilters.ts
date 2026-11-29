import { VILLAS, type Villa, type VillaStatus } from "@/lib/villas";

// The list's filters and order, and the villa open in the detail panel, as
// they stand in the URL: ?status=available&row=1&sort=plot&villa=07.
// Anything missing or unknown is "all" / the villa number / no villa.
export type VillaSort = "number" | "plot" | "plot-asc";
export type VillaFilters = { status: VillaStatus | null; row: number | null; sort: VillaSort };

export const ALL_FILTERS: VillaFilters = { status: null, row: null, sort: "number" };

export const STATUS_CHIPS: { label: string; value: VillaStatus | null }[] = [
  { label: "All", value: null },
  { label: "Available", value: "available" },
  { label: "Reserved", value: "reserved" },
  { label: "Sold", value: "sold" },
];
export const ROW_CHIPS: { label: string; value: number | null }[] = [
  { label: "All", value: null },
  { label: "Row 1", value: 1 },
  { label: "Row 2", value: 2 },
  { label: "Row 3", value: 3 },
];
// The list under the plan shows this many rows, and this many more per
// "View more"; a change of filters starts it over.
export const LIST_STEP = 8;

export const SORTS: { label: string; value: VillaSort }[] = [
  { label: "Villa no", value: "number" },
  { label: "Plot size, largest first", value: "plot" },
  { label: "Plot size, smallest first", value: "plot-asc" },
];

const STATUSES: VillaStatus[] = ["available", "reserved", "sold"];

export function readFilters(search: string): VillaFilters {
  const params = new URLSearchParams(search);
  const status = params.get("status") as VillaStatus | null;
  const row = Number(params.get("row"));
  const sort = params.get("sort") as VillaSort | null;
  return {
    status: status && STATUSES.includes(status) ? status : null,
    row: [1, 2, 3].includes(row) ? row : null,
    sort: sort && SORTS.some(({ value }) => value === sort) ? sort : "number",
  };
}

export function readVilla(search: string) {
  const id = Number(new URLSearchParams(search).get("villa"));
  return Number.isInteger(id) && id >= 1 && id <= VILLAS.length ? id : null;
}

// The page's address for these filters and open villa.
export function villasUrl({ status, row, sort }: VillaFilters, villa: number | null) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (row) params.set("row", String(row));
  if (sort !== "number") params.set("sort", sort);
  if (villa) params.set("villa", String(villa).padStart(2, "0"));
  const query = params.toString();
  return `${location.pathname}${query ? `?${query}` : ""}`;
}

const matches = ({ status, row }: VillaFilters) => (villa: Villa) =>
  (!status || villa.status === status) && (!row || villa.row === row);

// The villas the filters keep, in the chosen order.
export function filterVillas(filters: VillaFilters) {
  const kept = VILLAS.filter(matches(filters));
  if (filters.sort === "plot") return kept.sort((a, b) => b.plot - a.plot || a.id - b.id);
  if (filters.sort === "plot-asc") return kept.sort((a, b) => a.plot - b.plot || a.id - b.id);
  return kept;
}
