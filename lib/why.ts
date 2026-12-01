// Section 5, Why Myndos: timing and the slider's layout. Texts are in
// lib/constants.ts (WHY_LABEL, WHY_LINES, WHY_SLIDES); the sizes of part 1 and
// of the caption in styles/sections/why.css.

// Part 2: the first slide's photograph fills the screen but shows only
// through a square window in the middle. Once the stage fills the screen it
// pins and, with the scroll, the window opens to the full screen; the picture
// itself never moves. There the stage holds the scroll and the slider takes
// the wheel (WHY_SLIDER). In screens of scroll.
export const WHY_WINDOW = {
  side: "min(50svh, 80vw)", // the square's side, a CSS length
  radius: 16, // px, gone at full screen
  grow: 1, // the window opens to the full screen
  ease: "none",
  hold: 0.25, // the stage stays pinned this much longer; the slider holds the scroll in it
};

// The slider. Each wheel move (or swipe, or arrow key) is one step: from the
// full screen to the first slide, then from slide to slide. The big card in
// the middle moves to the small card at its top left, the small card at the
// bottom right grows into the big one, and the next slide's small card comes
// up from below the screen; the small card at the top left leaves upwards.
// Past the last slide, or back before the full screen, the page scrolls again.
// Sizes are shares of the stage's width unless noted.
export const WHY_SLIDER = {
  big: { left: 0.275, width: 0.45, inset: 2, radius: 24 }, // inset: rem from top and bottom; radius: px
  small: { width: 0.086, aspect: 164 / 170, gap: 0.015, radius: 14 }, // gap: from the big card
  duration: 1.2, // s, every card's move
  ease: "power3.inOut",
  incoming: 0.3, // s, the card coming onto the screen starts this much later
  textDelay: 0.5, // s, the new rows start this much after the old ones leave
  wheelGap: 160, // ms of quiet wheel before the next step is taken
  swipe: 40, // px of finger travel for a step
};

// Rows of text (the caption and the details) rise out from under their own
// lines one after the other and leave upwards the same way, in time rather
// than with the scroll; backwards on the way back.
export const WHY_ROWS = {
  line: 0.9, // s, each row
  stagger: 0.25, // s, between one row and the next
  ease: "power3.out",
  close: 1.6, // going back runs this many times faster
};

// The caption over the full-screen photograph, at the bottom left. Its rows
// start rising `lead` screens of scroll before the window is fully open.
export const WHY_CAPTION = { lead: 0.3 };

// The details beside the big card (lib/constants.ts: WHY_SLIDES). Their
// sizes: styles/sections/why.css.
export const WHY_DETAIL = { width: "20vw" };

// The slider in the mobile layout (globals.css: the `stack` variant), on the
// screen the browser bar leaves free: the big card across the top, a gutter
// from the edges; the details under it; under them, at the bottom, the small
// cards of the slide before (left) and after (right). Cards come in from the
// right and leave to the left. The big card takes the height the others
// leave (lib/whySlider.ts: layOut).
export const WHY_STACKED = {
  small: 0.28, // width, a share of the stage's; height from WHY_SLIDER.small.aspect
  smallMax: 0.2, // their height at most, a share of the free screen's (a tablet on its side)
  gap: 1.25, // rem, above and below the details
  radius: { big: 20, small: 12 }, // px
};

// Their column starts where the small card at the bottom right does.
const { big, small } = WHY_SLIDER;
export const WHY_COLUMN_LEFT = `${(big.left + big.width + small.gap) * 100}vw`;
