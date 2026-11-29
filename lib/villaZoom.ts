import { PLAN_H, PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";

// Opening a villa: the site plan (picture and outlines together) moves in on
// its plot, and over the last part of that move the close picture of a villa
// (all 24 are the same) fades in, settling from a little larger.
export const ZOOM = {
  desktop: { scale: 2.2, duration: 0.7 }, // the plan picture is 2752 px wide: no more than 2.2
  mobile: { scale: 1.6, duration: 0.5 },
  ease: "power3.inOut",
  fadeAt: 0.7, // share of the move after which the close picture fades in
  settle: { from: 1.08, duration: 0.6 }, // s; it keeps settling just after the move
  scrollFirst: 0.8, // s, the page scrolls to the plan before moving in
};

export const CLOSEUP = {
  src: "/images/s3-final.webp",
  alt: "A Myndos villa seen from the sea side: stone walls, a white upper floor and the pool in front.",
};

// The move, in px of a w x h frame: the plot's centre goes to the frame's
// centre as far as the picture allows (it never leaves an edge uncovered).
export function zoomTarget(id: number, w: number, h: number, scale: number) {
  const [px, py] = PLAN_PLOTS[id - 1].center;
  const cx = px / PLAN_W;
  const cy = py / PLAN_H;
  const clamp = (shift: number, c: number, size: number) =>
    Math.min(-c * size * (1 - scale), Math.max(size - scale * size - c * size * (1 - scale), shift));
  return {
    x: clamp((0.5 - cx) * w, cx, w),
    y: clamp((0.5 - cy) * h, cy, h),
    origin: `${cx * 100}% ${cy * 100}%`,
  };
}
