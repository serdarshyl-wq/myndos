// About, part 1: a centre slider ringed by tilted photo cards. Their places
// and sizes are in styles/sections/about.css.

import { layoutSizes } from "@/lib/constants";

export type Photo = { src: string; alt: string };
// place: its box in about.css (.about-card-<place>). side: the half it belongs
// to, and leaves to in part 2. flip: tilted the other way. sizes: its image
// width, below md and from md up.
export type Card = Photo & { place: string; side: "left" | "right"; flip?: boolean; sizes: string };

export const ABOUT_HEADING = ["Built into the hill,", "open to the west."];

export const ABOUT_SLIDES: Photo[] = [
  { src: "/images/s2_luxury_villa.webp", alt: "Stone villa with a lit pool and terrace at dusk" },
  { src: "/images/s2_pool.webp", alt: "Edge of an infinity pool facing the sea and islands at sunset" },
  { src: "/images/s2_rooftop.webp", alt: "Roof terrace with a fire table and sofa above the sea at dusk" },
];

// One tilt for every card, so they read as placed, not scattered. Cards with
// flip: true (the right-hand column) use the same angle the other way.
export const CARD_ROTATE = -4.2; // deg; negative = counter-clockwise

// A card's image width in vw in the mobile layout and the desktop one: its box
// is [--w, --h] in about.css (units of at most 1vw), and the photograph
// (2752 x 1536) covers it, so it is as wide as the box or as its height asks.
const PHOTO = 2752 / 1536;
const cover = ([w, h]: [number, number]) => `${Math.ceil(Math.max(w, h * PHOTO))}vw`;
const cardSizes = (mobile: [number, number], desktop: [number, number]) => layoutSizes(cover(desktop), cover(mobile));

export const ABOUT_CARDS: Card[] = [
  {
    src: "/images/s2_villas.webp",
    alt: "Rows of stone villas stepping down the hillside to the bay",
    place: "villas",
    side: "left",
    sizes: cardSizes([38, 35], [24.5, 22.4]),
  },
  {
    src: "/images/s2_architectural_detail.webp",
    alt: "Stone wall, timber pergola and olive branches at the villa entrance",
    place: "detail",
    side: "right",
    sizes: cardSizes([24, 16], [13.4, 8.9]),
  },
  {
    src: "/images/living_room.webp",
    alt: "Living room with a stone wall, linen sofa and glass doors to the terrace",
    place: "living",
    side: "right",
    flip: true,
    sizes: cardSizes([42, 24], [27.1, 15.6]),
  },
  {
    src: "/images/kitchen.webp",
    alt: "Kitchen with timber beams, an oak table and an olive-grove window",
    place: "kitchen",
    side: "left",
    sizes: cardSizes([34, 19], [20.1, 11.2]),
  },
  {
    src: "/images/bedroom.webp",
    alt: "Bedroom with floor-to-ceiling glass looking over the sea",
    place: "bedroom",
    side: "left",
    sizes: cardSizes([36, 20.5], [21.9, 12.5]),
  },
  {
    src: "/images/bathroom.webp",
    alt: "Bathroom with a stone tub under a window onto olive trees",
    place: "bathroom",
    side: "right",
    flip: true,
    sizes: cardSizes([38, 30], [25, 19.8]),
  },
];

// About, part 2: a large Satoshi sentence that opens line by line (the intro
// logo's wave), the slider shrunk into a thumbnail at the start of its first
// line, a rule that fills as the text opens, and a short note under it.
// Its layout is in styles/sections/about.css.
export const STORY_TEXT = {
  lines: [
    "Twenty-four homes in",
    "local stone and lime,",
    "turned to the islands",
    "and the long evening light.",
  ],
  note: "Each villa follows the slope it stands on: two floors stepping down to a terrace and an infinity pool that face the sea.",
  // The slot's photo (reduced motion only): 8.9vw wide in the desktop layout,
  // about 15vw in the mobile one (2 em of the sentence).
  slotSizes: layoutSizes("8.9vw", "15vw"),
};

// Scroll story, in timeline units (the pin turns them into scroll distance).
// Mobile: a pin 35 % shorter and no grow: once the cards have left, the
// slider drops straight from its place in part 1 into its slot.
export const STORY = {
  pin: "+=475%", // scroll distance the stage stays pinned
  pinMobile: "+=308.75%",
  big: { left: 5, top: 5, width: 90, height: 90 }, // slider at full size, % of the screen
  out: { at: 0, duration: 1 }, // cards leave, heading fades
  grow: { at: 0.2, duration: 1.2 }, // slider grows to `big`
  // Slider drops into its slot: quicker than the grow, not abrupt. Mobile:
  // as soon as the cards have left.
  shrink: { at: 1.9, atMobile: 1, duration: 1.4, ease: "power2.inOut" },
  // Share of the shrink after which the text starts. With the shrink's
  // power2.inOut ease, 0.6 is where the slider is ~30 % of the screen wide
  // (measured at 1920 px).
  textAt: 0.6,
  line: { gap: 0.3, duration: 0.6, stagger: 0.012 }, // per line of the sentence
  note: { duration: 0.6 },
  hold: 0.3, // still frame at the end before the pin releases
};
