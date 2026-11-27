// About, part 1: a centre slider ringed by tilted photo cards.
// Positions are in vw, measured from the 1920 px reference, so the whole
// composition scales with the screen width. Desktop only for now.

export type Box = { left: number; top: number; width: number; height: number };
export type Photo = { src: string; alt: string };
export type Card = Photo & { box: Box; flip?: boolean }; // flip: tilt the other way

export const ABOUT_HEIGHT = 50; // vw

export const ABOUT_HEADING = {
  lines: ["Built into the hill,", "open to the west."],
  // Zodiak sets these lines at ~8.4 em: 2.65 vw keeps them inside the 22.5 vw
  // gap between the left card and the small top card.
  box: { left: 26, top: 4.6, width: 22.5 },
  size: 2.65, // vw
};

export const ABOUT_SLIDER: Box = { left: 25.8, top: 13.8, width: 45.6, height: 18.6 };

export const ABOUT_SLIDES: Photo[] = [
  { src: "/images/s2_luxury_villa.webp", alt: "Stone villa with a lit pool and terrace at dusk" },
  { src: "/images/s2_pool.webp", alt: "Edge of an infinity pool facing the sea and islands at sunset" },
  { src: "/images/s2_rooftop.webp", alt: "Roof terrace with a fire table and sofa above the sea at dusk" },
];

// One tilt for every card, so they read as placed, not scattered. Cards with
// flip: true (the right-hand column) use the same angle the other way.
export const CARD_ROTATE = -4.2; // deg; negative = counter-clockwise

// box: left / top = position, width / height = size, all in vw.
export const ABOUT_CARDS: Card[] = [
  {
    src: "/images/s2_villas.webp",
    alt: "Rows of stone villas stepping down the hillside to the bay",
    box: { left: -0.7, top: 8.3, width: 24.5, height: 22.4 },
  },
  {
    src: "/images/s2_architectural_detail.webp",
    alt: "Stone wall, timber pergola and olive branches at the villa entrance",
    box: { left: 52.4, top: 2.6, width: 13.4, height: 8.9 },
  },
  {
    src: "/images/living_room.webp",
    alt: "Living room with a stone wall, linen sofa and glass doors to the terrace",
    box: { left: 72.9, top: 8.6, width: 27.1, height: 15.6 },
    flip: true,
  },
  {
    src: "/images/kitchen.webp",
    alt: "Kitchen with timber beams, an oak table and an olive-grove window",
    box: { left: 1.6, top: 32.8, width: 20.1, height: 11.2 },
  },
  {
    src: "/images/bedroom.webp",
    alt: "Bedroom with floor-to-ceiling glass looking over the sea",
    box: { left: 26.7, top: 35.8, width: 21.9, height: 12.5 },
  },
  {
    src: "/images/bathroom.webp",
    alt: "Bathroom with a stone tub under a window onto olive trees",
    box: { left: 72.6, top: 28.2, width: 25, height: 19.8 },
    flip: true,
  },
];

// The left / right half a card belongs to: it leaves to that side in part 2.
export const cardSide = ({ box }: Card) =>
  box.left + box.width / 2 < 50 ? "left" : "right";

// About, part 2: a large Satoshi sentence that opens line by line (the intro
// logo's wave), the slider shrunk into a thumbnail at the start of its first
// line, a rule that fills as the text opens, and a short note under it.
// Positions in vw from the top of the pinned stage (= the screen).
export const STORY_TEXT = {
  lines: [
    "Twenty-four homes in",
    "local stone and lime,",
    "turned to the islands",
    "and the long evening light.",
  ],
  note: "Each villa follows the slope it stands on: two floors stepping down to a terrace and an infinity pool that face the sea.",
  box: { left: 18.1, top: 12.5, width: 79 },
  size: 4.4, // vw
  thumb: { width: 8.9, height: 4.3 }, // the slider's landing slot, vw
  rule: { top: 31, width: 79 },
  noteBox: { top: 32.6, width: 18.5 },
  noteSize: 0.9, // vw
};

// Scroll story, in timeline units (the pin turns them into scroll distance).
export const STORY = {
  pin: "+=475%", // scroll distance the stage stays pinned
  big: { left: 5, top: 5, width: 90, height: 90 }, // slider at full size, % of the screen
  out: { at: 0, duration: 1 }, // cards leave, heading fades
  grow: { at: 0.2, duration: 1.2 }, // slider grows to `big`
  // Slider drops into its slot: quicker than the grow, not abrupt.
  shrink: { at: 1.9, duration: 1.4, ease: "power2.inOut" },
  // Share of the shrink after which the text starts. With the shrink's
  // power2.inOut ease, 0.6 is where the slider is ~30 % of the screen wide
  // (measured at 1920 px).
  textAt: 0.6,
  line: { gap: 0.3, duration: 0.6, stagger: 0.012 }, // per line of the sentence
  note: { duration: 0.6 },
  hold: 0.3, // still frame at the end before the pin releases
};

// Inline style for a box in vw.
export const vwBox = ({ left, top, width, height }: Box) => ({
  left: `${left}vw`,
  top: `${top}vw`,
  width: `${width}vw`,
  height: `${height}vw`,
});
