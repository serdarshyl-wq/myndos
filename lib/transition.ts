// The page transition (components/TransitionProvider.tsx). A link to another
// page of the site brings the fog of the hero -> About rise up over the whole
// screen (its two layers, the dense one a moment ahead of the wisps), and the
// name of the page it leads to rises letter by letter in the middle. Under
// the fog the page changes; then the fog flows on up and away, the name
// drifting up after it, slower, as it fades. Reduced motion: no fog and no
// name, only a short fade through bone.
export const TRANSITION = {
  cover: 0.4, // s, the fog rising over the screen
  lead: 0.06, // s, the dense layer ahead of the wisps
  ease: "power3.inOut",
  nameAt: 0.2, // s after the click: the name starts rising, as the fog closes
  name: 0.3, // s, each letter rising
  nameSpread: 0.12, // s from the first letter starting to the last
  nameEase: "power3.out",
  reveal: 0.45, // s, the fog flowing on up and away
  // While the fog leaves, the name rises this share of the screen's height
  // (the fog travels all of it and more) and fades.
  nameDrift: 0.2,
  wait: 2, // s: the page not shown by then, the fog opens all the same
  fade: 0.1, // s, each half of the reduced-motion fade
};

// The fog layers (the hero -> About band's, painted bone; Clouds.tsx), dense
// at the back, wisps in front. Each is fetched once the page is idle after
// its first paint, never with the page.
export const TRANSITION_FOG = [
  { src: "/images/cloud-full-bone.webp", aspect: 1376 / 768 },
  { src: "/images/cloud-edge-bone.webp", aspect: 1024 / 572 },
];

// The name shown for each page, by its path.
export const PAGE_NAMES: Record<string, string> = {
  "/": "Myndos",
  "/villas": "Villas",
  "/architecture": "Architecture",
  "/location": "Location",
  "/buying-in-turkey": "Buying in Turkey",
  "/contact": "Book a viewing",
};
