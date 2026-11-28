// Section 4, Surroundings: layout and scroll timing. Texts and photographs are
// in lib/constants.ts (SURROUNDINGS_SLIDES).
export const SURROUNDINGS = {
  titleSize: 4.2, // vw
  textSize: 0.95, // vw
  textWidth: 19, // vw
  pin: 2, // screens of scroll while the stage is pinned
  hold: 0.15, // share of the pin before and after the change of slide
  ease: "power2.inOut",
  // The second text card: a softer curve, and it trails the scroll by this
  // many seconds instead of following it to the pixel.
  cardEase: "sine.inOut",
  lag: 0.4, // s
};
