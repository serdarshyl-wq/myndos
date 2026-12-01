import { ROW_ELEVATION } from "@/lib/villas";

// Opening a villa. Wide screens: the detail panel slides in from the right
// while the site plan fills the column left of it, the open villa in its
// middle; both stay in view, nothing is dimmed. Narrow screens: the plan
// stays, the panel rises as a sheet to a fifth of the screen from its top,
// over a dark veil. Reduced motion: the plan stays, the panel fades in over it.
export const SPLIT = {
  column: 0.55, // the plan's share of the width; the panel takes the other 45%
  duration: 0.6, // s
  ease: "power3.inOut",
  fade: 0.2, // s, reduced motion
  scrollFirst: 0.8, // s, the page scrolls to the plan first
  sheetTop: 0.2, // narrow screens: the panel's top, a share of the screen (as in styles/sections/villas.css)
  swap: { x: 24, duration: 0.35 }, // px, s: the panel's content changing villa
};

// The panel's gallery (components/ui/VillaGallery): the view from the villa's
// row, shown large on opening, then the plot on the site plan, then these,
// the same for all 24 villas.
export const ROW_VIEW: Record<number, string> = {
  1: "/villas/view_row1.webp",
  2: "/villas/view_row2.webp",
  3: "/villas/view_row3.webp",
};
export const viewCaption = (row: number) => `View from Row ${row} · ${ROW_ELEVATION[row]} m above the sea`;

export const PLOT_ZOOM = 2; // the plot's place on the site plan, this much closer

export const VILLA_PICTURES = [
  { src: "/images/s3-final.webp", label: "the villa", alt: "The villa from above, its pool and terraces" },
  { src: "/images/living_room.webp", label: "the living room", alt: "The living room" },
  { src: "/images/kitchen.webp", label: "the kitchen", alt: "The kitchen" },
  { src: "/images/bedroom.webp", label: "the bedroom", alt: "A bedroom" },
  { src: "/images/bathroom.webp", label: "the bathroom", alt: "The bathroom" },
]; // TODO: copy (alt texts and labels)
