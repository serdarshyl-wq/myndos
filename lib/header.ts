// The site header: logo at the left, the menu button in the middle, the
// "Book a viewing" button at the right. Its colours invert against whatever
// passes under it (mix-blend-difference).
// On the home page it waits above the screen; the first scroll brings it down
// while the hero's large logo shrinks into its place, in time rather than
// with the scroll, and near the top on the way back it all runs backwards.
export const HEADER = {
  cta: "Book a viewing", // goes where the hero's does (lib/constants.ts: WHATSAPP_URL)
  logoSize: 1.5, // rem
  duration: 1, // s, the header coming down and the logo flying in
  ease: "power3.inOut",
  // On the way back up it starts running backwards this far from the top, in
  // screen heights: the smooth scroll takes a while over its last few pixels.
  backAt: 0.25,
  // While the final CTA fills the screen, which has a button of its own, the
  // header's button slides up out of sight; leaving it either way, it comes
  // back down.
  ctaSlide: 0.6, // s
};
