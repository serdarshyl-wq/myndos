// The page transition (components/PageTransition.tsx): two seconds, one
// unbroken movement. A link to another page of the site sends the clouds of
// the hero -> About rise (their two layers, painted bone) up across the whole
// screen and on out at the top, never stopping: in fast, through the middle
// slower, out fast again. The name of the page it leads to rides in the
// clouds, its letters rising into place as it comes up, and leaves with
// them. The page changes while the clouds fill the screen. Reduced motion: no
// clouds and no name, only a short fade through bone.
export const TRANSITION = {
  duration: 2, // s, from the click until the clouds have left
  lead: 0.08, // s, the back layer ahead of the front
  // How fast the clouds pass the middle of the screen, against how fast they
  // come in and go out: slow enough to read the name, never a halt.
  calm: 0.3,
  // The name: its letters start rising this long before it reaches the
  // middle of the screen, each taking `name`, the last `nameSpread` after the
  // first.
  nameBefore: 0.45,
  name: 0.4,
  nameSpread: 0.15,
  nameEase: "cubic-bezier(0.215, 0.61, 0.355, 1)", // GSAP's power3.out
  wait: 2, // s: the page not shown by then, the clouds go on all the same
  // s after the page has loaded, then at its first idle moment, the clouds'
  // pictures are fetched: never in competition with the page's own.
  fetchAfter: 1.5,
  fade: 0.1, // s, each half of the reduced-motion fade
};

// The clouds' way over time, both 0..1: speed A at the start and the end,
// dipping smoothly (a sine) to `calm` of it in the middle.
const A = 1 / (1 - (2 * (1 - TRANSITION.calm)) / Math.PI);
const B = A * (1 - TRANSITION.calm);
export const cloudEase = (p: number) => A * p + (B / Math.PI) * (Math.cos(Math.PI * p) - 1);

// When (0..1) the clouds have come `share` of their way.
export function cloudAt(share: number) {
  let [low, high] = [0, 1];
  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2;
    if (cloudEase(mid) < share) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

// The cloud layers (the hero -> About band's, painted bone; Clouds.tsx),
// dense at the back, wisps in front. Each picture is fetched once the page is
// idle after loading, never with the page.
export const TRANSITION_FOG = [
  { src: "/images/cloud-full-bone.webp", aspect: 1376 / 768 },
  { src: "/images/cloud-edge-bone.webp", aspect: 1024 / 572 },
];

// Inside a layer the band repeats down its whole body, each one this share
// of a band below the one before: the folds of the cloud fill the screen.
export const FOG_STEP = 0.6;

// Sent on the document when the clouds have covered the screen (the menu
// closes under them).
export const PAGE_COVERED = "myndos:pagecovered";

// The name shown for each page, by its path.
export const PAGE_NAMES: Record<string, string> = {
  "/": "Myndos",
  "/villas": "Villas",
  "/architecture": "Architecture",
  "/location": "Location",
  "/buying-in-turkey": "Buying in Turkey",
  "/contact": "Book a viewing",
};
