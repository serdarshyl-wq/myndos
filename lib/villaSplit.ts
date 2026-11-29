// Opening a villa. Wide screens: the site plan shrinks to the left while the
// detail panel slides in from the right; both stay in view, nothing is
// dimmed. Narrow screens: the plan stays, the panel rises as a full-screen
// sheet. Reduced motion: the plan stays, the panel fades in over it.
export const SPLIT = {
  planScale: 0.55, // the panel takes the other 45%
  duration: 0.6, // s
  ease: "power3.inOut",
  fade: 0.2, // s, reduced motion
  scrollFirst: 0.8, // s, the page scrolls to the plan first
  swap: { x: 24, duration: 0.35 }, // px, s: the panel's content changing villa
  // s: the quote's lines rising over the plan as it shrinks (wide screens)
  quote: { at: 0.3, line: 0.7, stagger: 0.12, ease: "power3.out" },
};

// Over the shrunk plan, in the room it leaves above it.
export const SPLIT_QUOTE = ["Above the harbour", "of ancient Myndos."];

// The panel's pictures, the same for all 24 villas: the first is shown large
// on opening; the strip under it picks the others.
export const VILLA_PICTURES = [
  { src: "/images/s3-final.webp", label: "the villa", alt: "The villa from above, its pool and terraces" },
  { src: "/images/hero-desktop.webp", label: "the villas at dusk", alt: "The villas on the hillside above the sea" },
  { src: "/images/living_room.webp", label: "the living room", alt: "The living room" },
  { src: "/images/kitchen.webp", label: "the kitchen", alt: "The kitchen" },
  { src: "/images/bedroom.webp", label: "the bedroom", alt: "A bedroom" },
  { src: "/images/bathroom.webp", label: "the bathroom", alt: "The bathroom" },
]; // TODO: copy (alt texts and labels)
