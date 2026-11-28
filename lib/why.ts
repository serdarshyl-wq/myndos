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
// window in the middle. Once the stage fills the screen it pins and the window
// opens to the full screen; the picture itself never moves. In screens of
// scroll.
export const WHY_WINDOW = {
  side: "min(50svh, 80vw)", // the square's side, a CSS length
  radius: 16, // px, gone at full screen
  grow: 1, // the window opens to the full screen
  ease: "none",
};

// The text at the bottom left once the window is fully open: the label, then
// each line of the title, rises out from under its own row. It plays in time,
// not with the scroll, and sinks back when the window starts to close.
export const WHY_CAPTION = {
  labelSize: 0.7, // rem
  titleSize: 6.6, // vw
  line: 0.9, // s, each row rising
  stagger: 0.25, // s, between one row and the next
  ease: "power3.out",
  close: 1.6, // closing runs the opening backwards, this many times faster
};
