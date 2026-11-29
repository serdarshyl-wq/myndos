import { ROW_ELEVATION } from "@/lib/villas";
import { VILLA_FACTS } from "@/lib/villaFacts";

// The Architecture page: its texts; its opening picture; the three
// principles, each a photograph beside its title, its text and the facts it
// rests on; the materials, each with where it is used (docs/interiors.md);
// and the golden-hour sun.

// The page's running text: Satoshi, at the size of Section 4's card text
// (never under 1rem).
export const BODY = "font-satoshi text-base leading-[1.6] lg:text-[max(0.95vw,1rem)]";

export const ARCHITECTURE_TEXT = {
  intro: "Twenty-four houses, one design: stone below, plaster above, and every main room open to the sea.",
  materials: "Five materials, chosen to age well by the sea.",
  plans:
    "Four bedrooms, each with its own bathroom. Living spaces on the ground floor, bedrooms above, a roof terrace over the living wing.",
  light:
    "The sea façade faces south-west. At golden hour the low sun comes in through the living room's glass and reaches deep into the room.",
};

// A block: a photograph, a title, its text and the lines under it.
export type Block = {
  title: string;
  image: { src: string; alt: string };
  text?: string;
  facts: string[];
};

export const ARCHITECTURE_IMAGE = {
  src: "/images/s2_architectural_detail.webp",
  alt: "Stone wall, timber pergola and olive branches at the villa entrance",
};

const heights = Object.values(ROW_ELEVATION).join(" / ");

// Names and uses as given for the page (docs/interiors.md).
export const MATERIALS: Block[] = [
  {
    title: "Local limestone",
    image: { src: "/images/architecture/mat_01_limestone.webp", alt: "Rough limestone wall with an olive branch in low sun" },
    facts: ["Ground floor walls, tower, retaining walls"],
  },
  {
    title: "Lime plaster",
    image: { src: "/images/architecture/mat_02_plaster.webp", alt: "Hand-troweled lime plaster with the shadow of olive leaves" },
    facts: ["Upper floor walls, warm white, hand-troweled"],
  },
  {
    title: "Travertine",
    image: { src: "/images/architecture/mat_03_travertine.webp", alt: "Travertine paving with drops of water in evening light" },
    facts: ["Terraces, pool coping, window surrounds, floors"],
  },
  {
    title: "Weathered timber",
    image: { src: "/images/architecture/mat_04_timber.webp", alt: "Dark timber pergola beams under a reed-mat ceiling" },
    facts: ["Pergola (reed-mat ceiling), doors, shutters"],
  },
  {
    title: "Anthracite aluminium",
    image: { src: "/images/architecture/mat_05_frame.webp", alt: "Slim anthracite sliding frame set deep in a pale stone surround" },
    facts: ["Slim sliding frames, 45 mm profiles, set 25 cm deep in 40 cm walls"],
  },
];

// TODO: copy (the wording of the facts)
export const PRINCIPLES: Block[] = [
  {
    title: "Built into the hill",
    image: { src: "/images/s2_villas.webp", alt: "Rows of stone villas stepping down the hillside to the bay" },
    text: "The site falls steeply to the water. Rather than levelling it, the villas follow it: three rows on stone terraces, each high enough to look out over the roofs below.",
    facts: ["Three terraced rows", `${heights} m above the sea`, "Dry-stone retaining walls"],
  },
  {
    title: "Turned to the sea",
    image: { src: "/images/s2_pool.webp", alt: "Edge of an infinity pool facing the sea and islands at sunset" },
    text: "Every main room faces south-west. The living room opens through 5.2 metres of sliding glass onto a terrace at the same level, and the pool runs out to the edge of the view.",
    facts: [
      "Sea facade facing south-west (225°)",
      "5.2 m floor-to-ceiling sliding glass",
      "Level threshold to the terrace",
      `${VILLA_FACTS.pool} infinity pool`,
    ],
  },
  {
    title: "Made of the place",
    image: { src: "/images/s2_luxury_villa.webp", alt: "Stone villa with a lit pool and terrace at dusk" },
    text: "The materials come from the coast around it: limestone laid by hand, lime plaster, travertine underfoot and timber left to weather in the sun and salt.",
    // The five materials below, by name.
    facts: MATERIALS.map(({ title }) => title),
  },
];


// The sun of the golden-hour light (the model's day lighting, build_lighting.py;
// docs/interiors.md): its azimuth and its height above the horizon, degrees.
export const GOLDEN_SUN = { azimuth: 250, elevation: 6.2 };

// Inside: five rooms, each named with its net area from the floor plans
// (`room`: its id in lib/floorPlans.ts). The first two across the page, the
// other three under them.
export const INSIDE = [
  {
    room: "living",
    image: { src: "/images/living_room.webp", alt: "Living room with a stone wall, a linen sofa and sliding glass to the terrace" },
  },
  {
    room: "kitchen",
    image: { src: "/images/kitchen.webp", alt: "Kitchen with timber beams, an oak table and a travertine island" },
  },
  {
    room: "master_bedroom",
    image: { src: "/images/bedroom.webp", alt: "Bedroom with floor-to-ceiling glass over the sea" },
  },
  {
    room: "master_bath",
    image: { src: "/images/bathroom.webp", alt: "Bathroom with a stone tub under a window onto olive trees" },
  },
  {
    room: "roof_terrace",
    image: { src: "/images/s2_rooftop.webp", alt: "Roof terrace with a fire table and sofa above the sea at dusk" },
  },
];

export const CLOSING = {
  text: "Come and see it in the light it was designed for.",
  villas: "See the villas",
  viewing: "Book a viewing", // where every "Book a viewing" goes (WHATSAPP_URL)
};
