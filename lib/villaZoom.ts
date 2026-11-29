import { PLAN_H, PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";

// Opening a villa: the page scrolls to the site plan, the plan (picture and
// outlines together) moves in on the plot while the outlines fade, then a
// short film flies in to the villa (all 24 are the same, so one film serves),
// and the detail panel opens over its end.
export const ZOOM = {
  // Exactly 2: the film's first frame is the plan picture at 2x on a plot.
  scale: 2,
  duration: 0.6, // s
  ease: "power2.in",
  layerFade: 0.2, // s, the outlines, numbers and label going out as the move starts
  scrollFirst: 0.8, // s, the page scrolls to the plan before moving in
};

export const FLYIN = {
  desktop: "/villas/villa_flyin_1080.mp4",
  mobile: "/villas/villa_flyin_720.mp4", // narrow screens, saved data or a slow connection
  poster: "/villas/villa_flyin_poster.jpg",
  fade: 0.25, // s, plan to film and back
  panelAt: 0.7, // share of the film after which the panel opens
};

export const PANEL = { duration: 0.6 }; // s, the detail panel sliding in or out

// The move, in px of a w x h frame: the plot's centre goes to the frame's
// centre, as the film's first frame has it (near the plan's edges this leaves
// some of the frame beyond the picture, briefly, before the film covers it).
export function zoomTarget(id: number, w: number, h: number) {
  const [px, py] = PLAN_PLOTS[id - 1].center;
  const cx = px / PLAN_W;
  const cy = py / PLAN_H;
  return { x: (0.5 - cx) * w, y: (0.5 - cy) * h, origin: `${cx * 100}% ${cy * 100}%` };
}
