import summary from "@/lib/plans/summary.json";

// What every villa is, from the floor plans' figures (docs/plans/summary.json,
// copied to lib/plans by scripts/copy-assets.mjs): the one source for the
// Villas page and the Architecture page. Areas are said to the square metre.
const m2 = (value: number) => `${Math.round(value)} m²`;
const [poolLength, poolWidth] = summary.pool.inner_m;
const { gross_enclosed_m2: gross, net_m2: net, terraces_m2: terraces } = summary;

export const VILLA_FACTS = {
  bedrooms: summary.bedrooms,
  bathrooms: summary.bathrooms,
  wc: summary.wc,
  ensuite: summary.ensuite_every_bedroom,
  built: `≈ ${m2(gross.total_excl_garage)}`,
  garage: m2(gross.garage),
  net: m2(net.total_living),
  pool: `${poolLength} × ${poolWidth} m`,
  roofTerrace: m2(terraces.upper_terrace_plus_3_30),
};

const { bedrooms, bathrooms, wc, ensuite, built, garage, net: living, pool, roofTerrace } = VILLA_FACTS;

// Said once above the villa list and in the villa panel.
export const SHARED_FACTS = [
  { label: "Bedrooms", value: ensuite ? `${bedrooms} (all en-suite)` : String(bedrooms) },
  { label: "Built area", value: `${built} (+ ${garage} garage)` },
  { label: "Pool", value: `${pool}, infinity edge` },
];

// Under the floor plans: value, then what it counts.
export const PLAN_SUMMARY = [
  { value: String(bedrooms), label: "Bedrooms" },
  { value: wc ? `${bathrooms} + WC` : String(bathrooms), label: "Bathrooms" },
  { value: built, label: "Built" },
  { value: living, label: "Net living" },
  { value: pool, label: "Pool" },
  { value: roofTerrace, label: "Roof terrace" },
];
