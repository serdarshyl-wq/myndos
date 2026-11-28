// Section 5, Why Myndos: layout. Texts are in lib/constants.ts (WHY_LABEL,
// WHY_LINES).
export const WHY = {
  labelSize: 0.75, // rem
  sentenceSize: 6.2, // vw
};

// Part 2 opens on this photograph, at its original resolution.
export const WHY_HARBOUR = {
  src: "/images/s5-harbour.webp",
  alt: "A harbour taverna at sunset: tables laid with linen and carafes on the stone quay, wooden fishing boats moored alongside, islands across the water.",
};

// Part 2: the photograph fills the screen but shows only through a square
// window in the middle. Once the stage fills the screen it pins: the window
// opens to the full screen, rests, then closes in to a card in the middle with
// the details beside it. The picture itself never moves. In screens of scroll.
export const WHY_WINDOW = {
  side: "min(50svh, 80vw)", // the square's side, a CSS length
  radius: 16, // px, gone at full screen
  grow: 1, // the window opens to the full screen
  ease: "none",
  hold: 0.6, // full screen, with the caption
  shrink: 1, // the window closes in to the card
  shrinkEase: "sine.inOut",
};

// The card the photograph becomes: its edges' distance from the screen's.
export const WHY_CARD = {
  x: "27.5vw", // left and right
  y: "2rem", // top and bottom
  radius: 24, // px
};

// Beside the card: the details (lib/constants.ts: WHY_HARBOUR_DETAIL) and, at
// the bottom, a small card of the next photograph that comes up from below the
// screen over the last `miniShare` of the shrink.
export const WHY_DETAIL = {
  left: "74vw", // the column's left edge
  width: "20vw",
  labelSize: 0.62, // rem
  titleSize: 2.75, // vw
  textSize: 0.72, // vw
  tagSize: 0.58, // rem
  miniWidth: "8.6vw",
  miniRadius: 14, // px
  miniShare: 0.5,
};

export const WHY_NEXT = {
  src: "/images/s5-myndos.webp",
  alt: "The stone walls of the ancient harbour of Myndos, half under clear water at sunset, islands beyond.",
};

// The text at the bottom left once the window is fully open: the label, then
// each line of the title, rises out from under its own row; it leaves upwards
// the same way as the window closes in. It plays in time, not with the scroll.
// The details beside the card come and go the same way, starting as the
// small card starts to come up.
export const WHY_CAPTION = {
  bottom: "10svh", // from the bottom of the screen; left: 2rem
  labelSize: 0.7, // rem
  titleSize: 6.6, // vw
  line: 0.9, // s, each row rising
  stagger: 0.25, // s, between one row and the next
  ease: "power3.out",
  close: 1.6, // closing runs the opening backwards, this many times faster
};
