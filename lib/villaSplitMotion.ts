import gsap from "gsap";
import { NARROW } from "@/hooks/useNarrow";
import { PLAN_PLOTS, PLAN_W } from "@/lib/sitePlanView";
import { SPLIT } from "@/lib/villaSplit";

// Wide screens, with motion: the plan beside the panel.
export const besidePanel = (reduced: boolean) => !reduced && !matchMedia(NARROW).matches;

// The left column beside the panel: under the header, down to the screen's
// foot. The plan fills it like object-fit: cover (its sides may go), so its
// scale is the larger of the two fits. Sizes are the plan's own, untransformed.
const headerHeight = () => document.querySelector("header")?.offsetHeight ?? 0;
const columnWidth = () => innerWidth * SPLIT.column;
const coverScale = (stage: HTMLElement) =>
  Math.max((innerHeight - headerHeight()) / stage.offsetHeight, columnWidth() / stage.offsetWidth);

// The plan and the panel in one paused timeline (lib/villaSplit). Wide: the
// panel slides in from the right while the plan grows or shrinks (from its top
// left) to fill the left column, its plot numbers scaled back so they read the
// same; panTo moves it across. Narrow: the panel rises from below as the veil
// over the page above it ([data-panel-scrim]) darkens. Reduced
// motion: the panel fades in. Beside the plan, a bone strip the header's
// height ([data-header-veil]) fades in under the header, so no page text
// shows behind it. Anything an earlier timeline left is cleared first.
export function splitTimeline(stage: HTMLElement, aside: HTMLElement, reduced: boolean) {
  const numbers = stage.querySelectorAll("[data-plot-number]");
  const veil = document.querySelector<HTMLElement>("[data-header-veil]");
  const scrim = document.querySelector<HTMLElement>("[data-panel-scrim]");
  gsap.set([stage, aside, ...numbers, veil, scrim], { clearProps: "transform,opacity,visibility" });
  gsap.set(veil, { height: headerHeight() });
  const tl = gsap.timeline({ paused: true, defaults: { duration: SPLIT.duration, ease: SPLIT.ease } });
  if (reduced) return tl.fromTo([aside, veil, scrim], { autoAlpha: 0 }, { autoAlpha: 1, duration: SPLIT.fade, ease: "none" });
  if (matchMedia(NARROW).matches) {
    return tl.fromTo(aside, { yPercent: 100 }, { yPercent: 0 }, 0).fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1 }, 0);
  }
  const scale = coverScale(stage);
  const y = headerHeight() - stage.getBoundingClientRect().top;
  return tl
    .fromTo(aside, { xPercent: 100 }, { xPercent: 0 }, 0)
    .fromTo(veil, { autoAlpha: 0 }, { autoAlpha: 1 }, 0)
    .fromTo(stage, { y: 0, scale: 1, transformOrigin: "0% 0%" }, { y, scale }, 0)
    .fromTo(numbers, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1 / scale }, 0);
}

// Across, apart from the timeline (so another villa can move it while open):
// the villa's plot at the column's middle, held so the plan still fills the
// column; null: back to where it stood.
export function panTo(stage: HTMLElement, id: number | null, instant = false) {
  let x = 0;
  if (id !== null) {
    const width = columnWidth();
    const full = stage.offsetWidth * coverScale(stage);
    const centre = width / 2 - (PLAN_PLOTS[id - 1].center[0] / PLAN_W) * full;
    x = Math.min(0, Math.max(width - full, centre));
  }
  if (instant) gsap.set(stage, { x });
  else gsap.to(stage, { x, duration: SPLIT.duration, ease: SPLIT.ease, overwrite: "auto" });
}

// The panel's content coming in for another villa, from the side it lies on.
export function swapIn(aside: HTMLElement, step: 1 | -1) {
  const body = aside.querySelector("[data-panel-body]");
  if (!body) return;
  gsap.fromTo(
    body,
    { x: SPLIT.swap.x * step, autoAlpha: 0 },
    { x: 0, autoAlpha: 1, duration: SPLIT.swap.duration, ease: "power2.out", overwrite: true },
  );
}
