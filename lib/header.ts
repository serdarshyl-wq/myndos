// The site header: logo at the left, the menu button in the middle, the
// "Book a viewing" button at the right. Its colours invert against whatever
// passes under it (mix-blend-difference).
// On the home page it waits above the screen; the first scroll brings it down
// while the hero's large logo shrinks into its place, in time rather than
// with the scroll, and back at the very top it all runs backwards.
export const HEADER = {
  cta: "Book a viewing", // goes where the hero's does (lib/constants.ts: WHATSAPP_URL)
  logoSize: 1.5, // rem
  duration: 1, // s, the header coming down and the logo flying in
  ease: "power3.inOut",
};
