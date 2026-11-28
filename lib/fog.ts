import { CLOUD_BAND } from "@/lib/constants";

// The fog rise: a section climbs over the one before it, its band of fog
// first (components/ui/FogRise). Used from the hero to About and from
// Section 4 to Section 5.
export type FogRise = {
  first: number; // screens of scroll over which the fog makes its first move...
  to: number; // ...up this share of its way (the band and one screen)
  ease: string; // of that first move
};

// The fog comes up 65 % of its way, smoothly, over the first 0.35 screens of
// scroll (about three turns of the wheel); the rest follows the scroll.
export const FOG_RISE: FogRise = { first: 0.35, to: 0.65, ease: "sine.inOut" };

// Height of the fog band at full width, in vw.
const BAND_VW = (100 * CLOUD_BAND.height) / CLOUD_BAND.width;

// The full way the content rises, in px: its fog band and one screen.
export const fogWay = () => (innerWidth * BAND_VW) / 100 + innerHeight;

// How much scroll the rise takes: the first move, then the rest of the way at
// the pace of the scroll.
export const fogRiseLength = ({ first, to }: FogRise = FOG_RISE) =>
  first * innerHeight + (1 - to) * fogWay();

// Margins (CSS) that place a rising section in the flow.
// The full way: the section before stays pinned while this one rises.
export const FOG_PULL_FULL = `calc(-100svh - ${BAND_VW}vw)`;
// Way less rise: the rise starts with the first scroll of the page (no pin).
export const fogPullLead = ({ first, to }: FogRise = FOG_RISE) =>
  `calc(${-(to - first) * 100}svh - ${to * BAND_VW}vw)`;
