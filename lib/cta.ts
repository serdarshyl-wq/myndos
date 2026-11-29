// Final CTA: a photograph shows through a window in the middle of
// the screen; as soon as the section comes onto the screen (the first scroll
// after the slider above) the window opens to the full screen by itself, in time rather than with the scroll. The
// picture itself never moves. A large title sits at its bottom left; at its
// bottom right, a short text over the link, their bottom edge on the title's
// baseline. On a narrow screen the text and the link follow under the title.
export const CTA = {
  image: {
    src: "/images/s2_rooftop.webp",
    alt: "An infinity pool at sunset, its still water level with the sea below, a hillside of olive trees and islands on the horizon.",
  },
  title: ["Viewings by", "appointment"], // one entry per line
  text: "Twenty-four villas on the hillside above Gümüşlük. Tell us when you would like to visit and we will show you around.",
  // The hero's link (WaveLink), larger; it goes where the hero's "Book a
  // viewing" does (lib/constants.ts: CONTACT_HREF).
  link: "Book a viewing →",
  scale: 0.45, // the window starts at 45 % of the screen
  radius: 16, // px, as seen at the start; gone at full screen
  // Share of the screen the section fills when the window opens: 0 = as soon
  // as its top comes onto the screen, so it has opened by the time it fills it.
  openAt: 0,
  duration: 1.4, // s
  ease: "power3.inOut",
  close: 1.4, // going back up runs the opening backwards, this many times faster
  // The title's lines rise one after the other out from under their own rows
  // while the window opens, starting this share of the way into it.
  lines: { at: 0.4, duration: 0.9, stagger: 0.2, ease: "power3.out" },
  bottom: "10svh", // the title and the button column, from the bottom of the screen
  titleSize: 8, // vw
  textSize: 0.8, // vw, never under 0.875rem
  textWidth: 22, // vw, the text and the link under it, beside the title
  shade: 0.55, // opacity of the obsidian shading the bottom right corner, under the text
};
