import { ROW_ELEVATION } from "@/lib/villas";
import { VILLA_FACTS } from "@/lib/villaFacts";

// The Architecture page: its opening picture and the three principles, each
// a photograph beside its title and the facts it rests on. Their short texts
// are still to come (TODO: copy in the section).

export type Principle = {
  title: string;
  image: { src: string; alt: string };
  facts: string[];
};

export const ARCHITECTURE_IMAGE = {
  src: "/images/s2_architectural_detail.webp",
  alt: "Stone wall, timber pergola and olive branches at the villa entrance",
};

const heights = Object.values(ROW_ELEVATION).join(" / ");

// TODO: copy (the wording of the facts)
export const PRINCIPLES: Principle[] = [
  {
    title: "Built into the hill",
    image: { src: "/images/s2_villas.webp", alt: "Rows of stone villas stepping down the hillside to the bay" },
    facts: ["Three terraced rows", `${heights} m above the sea`, "Dry-stone retaining walls"],
  },
  {
    title: "Turned to the sea",
    image: { src: "/images/s2_pool.webp", alt: "Edge of an infinity pool facing the sea and islands at sunset" },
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
    facts: ["Local limestone", "Lime plaster", "Travertine", "Dark timber"],
  },
];
