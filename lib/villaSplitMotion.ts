import gsap from "gsap";
import { NARROW } from "@/hooks/useNarrow";
import { SPLIT } from "@/lib/villaSplit";

// The plan and the panel in one paused timeline (lib/villaSplit). Wide: the
// panel slides in from the right while the plan shrinks to the left and moves
// to the middle height of the screen under the header, its plot numbers
// growing back so they read the same. Narrow: the panel rises from below.
// Reduced motion: the panel fades in. Anything an earlier timeline left is
// cleared first.
export function splitTimeline(stage: HTMLElement, aside: HTMLElement, reduced: boolean) {
  const numbers = stage.querySelectorAll("[data-plot-number]");
  gsap.set([stage, aside, ...numbers], { clearProps: "transform,opacity,visibility" });
  const tl = gsap.timeline({ paused: true, defaults: { duration: SPLIT.duration, ease: SPLIT.ease } });
  if (reduced) return tl.fromTo(aside, { autoAlpha: 0 }, { autoAlpha: 1, duration: SPLIT.fade, ease: "none" });
  if (matchMedia(NARROW).matches) return tl.fromTo(aside, { yPercent: 100 }, { yPercent: 0 });
  const { top, height } = stage.getBoundingClientRect();
  const header = document.querySelector("header")?.offsetHeight ?? 0;
  const middle = (header + innerHeight) / 2 - (top + height / 2);
  return tl
    .fromTo(aside, { xPercent: 100 }, { xPercent: 0 }, 0)
    .fromTo(stage, { y: 0, scale: 1, transformOrigin: "0% 50%" }, { y: middle, scale: SPLIT.planScale }, 0)
    .fromTo(numbers, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1 / SPLIT.planScale }, 0);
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
