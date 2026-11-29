import { WHY_SLIDES } from "@/lib/constants";
import type { Block, Picture } from "@/lib/page";

// The Location page: its texts, its blocks (Myndos, the village), the
// distances from Gümüşlük, and the places on its map. Its photographs are
// Section 5's.
const picture = (src: string): Picture => ({ src, alt: WHY_SLIDES.find(({ image }) => image === src)!.alt });

export const LOCATION_IMAGE = picture("/images/s5-harbour.webp");

export const LOCATION_TEXT = {
  intro:
    "At the western tip of the Bodrum Peninsula, where the road runs out of land and drops to a quiet bay.",
  route: "Getting here",
  note: "Driving times are approximate and vary with summer traffic.",
  closing: "Close enough to everything. Far enough from it.",
};

export const MYNDOS: Block = {
  title: "Built on Myndos",
  image: picture("/images/s5-myndos.webp"),
  text: "Gümüşlük sits on the ancient city of Myndos, founded by Mausolus in the 4th century BC and known in antiquity for its strong walls and good harbour. Parts of the old town now lie under the sea: walk out through knee-deep water towards Rabbit Island and the foundations are still there beneath your feet.",
  facts: ["Founded · 4th century BC", "Rabbit Island · reached on foot", "Named for · its ancient silver mines"],
};

export const VILLAGE: Block = {
  title: "Around the village",
  image: picture("/images/s5-path.webp"),
  text: "The waterfront is closed to cars, so evenings start with a walk: fish restaurants with tables on the water, the sun going down behind the islands, and since 2004 a classical music festival in the village each summer.",
  facts: [],
};

// By road from Gümüşlük; the numbers roll into place (CountUp).
export const DISTANCES = [
  { route: "bodrum", label: "Bodrum town", distance: "≈ 28 km", time: "40 min" },
  { route: "airport", label: "Milas–Bodrum Airport", distance: "≈ 56 km", time: "1 h" },
];

// The places on the map (lib/locationMap.json has where), each named beside
// its dot on the side given (components/ui/RouteMap.tsx).
export const MAP_PLACES = [
  { id: "gumusluk", name: "Myndos Villas", note: "Gümüşlük", side: "wideLeft", home: true },
  { id: "bodrum", name: "Bodrum", side: "below" },
  { id: "airport", name: "Milas–Bodrum Airport", note: "BJV", side: "left" },
] as const;

// Faint names on the map, without a dot: the sea and the island.
export const MAP_AREAS = [
  { id: "aegean", name: "Aegean Sea" },
  { id: "kos", name: "Kos" },
] as const;
