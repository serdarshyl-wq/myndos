// Section 3: the tour_start render grows to full screen and hands over to the
// 3D villa tour.

// The render is the tour's first frame, shot from the same camera as the 3D
// scene. Encoded by the pipeline at three widths; scripts/copy-assets.mjs
// copies the files in as they are.
const WIDTHS = [1920, 2560, 3840];
const srcSet = (ext: string) =>
  WIDTHS.map((width) => `/assets/tour/tour_start_day_${width}.${ext} ${width}w`).join(", ");

export const TOUR_IMAGE = {
  avif: srcSet("avif"),
  webp: srcSet("webp"),
  src: "/assets/tour/tour_start_day_1920.webp",
  width: 3840,
  height: 2160,
  alt: "A Myndos villa seen from the hillside at golden hour: a stone ground floor, a white upper floor, a roof terrace and a pool terrace among olive trees, with the sea behind.",
};

export const TOUR_MARQUEE = {
  text: "MYNDOS VILLAS",
  separator: "—",
  repeat: 4, // per half of the strip; one half must be wider than the screen
  size: 10, // rem
};

// The stage pins once it fills the screen. Durations are in screens of scroll.
export const TOUR_INTRO = {
  scale: 0.35, // the window on the render starts at 35 % of the screen
  radius: 16, // px, as seen at the start; gone at full screen
  grow: 1, // the window opens to the full screen
  ease: "none",
  marqueeOut: 1, // share of the growth over which the marquee fades
  tour: 7, // the pinned 3D tour that follows
};

export const TOUR_SCENE = {
  loadAhead: 1, // screens before the stage at which three.js and the files start loading
  fade: 0.8, // s, the canvas fading in over the render once its first frame is drawn
};
