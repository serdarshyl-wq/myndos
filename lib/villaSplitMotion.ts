import gsap from "gsap";
import { NARROW } from "@/hooks/useNarrow";
import { SPLIT } from "@/lib/villaSplit";

// The plan and the panel in one paused timeline (lib/villaSplit). Wide: the
// panel slides in from the right while the plan shrinks to the left and moves
// to the screen's middle height (with the block around it, the plan's parent),
// its plot numbers growing back so they read the same. Narrow: the panel rises from
// below. Reduced motion: the panel fades in. On wide screens the quote's rows
// rise as the plan shrinks (components/ui/SplitQuote). Anything an earlier
// timeline left is cleared first.
export function splitTimeline(stage: HTMLElement, aside: HTMLElement, reduced: boolean) {
  const block = stage.parentElement!;
  const numbers = stage.querySelectorAll("[data-plot-number]");
  const quote = block.querySelectorAll('[data-row="split"]');
  const { at, line, stagger, ease } = SPLIT.quote;
  gsap.set([block, stage, aside, ...numbers], { clearProps: "transform,opacity,visibility" });
  const tl = gsap.timeline({ paused: true, defaults: { duration: SPLIT.duration, ease: SPLIT.ease } });
  if (reduced) return tl.fromTo(aside, { autoAlpha: 0 }, { autoAlpha: 1, duration: SPLIT.fade, ease: "none" });
  if (matchMedia(NARROW).matches) return tl.fromTo(aside, { yPercent: 100 }, { yPercent: 0 });
  const { top, height } = stage.getBoundingClientRect();
  const middle = innerHeight / 2 - (top + height / 2);
  return tl
    .fromTo(aside, { xPercent: 100 }, { xPercent: 0 }, 0)
    .fromTo(block, { y: 0 }, { y: middle }, 0)
    .fromTo(stage, { scale: 1, transformOrigin: "0% 50%" }, { scale: SPLIT.planScale }, 0)
    .fromTo(numbers, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1 / SPLIT.planScale }, 0)
    .fromTo(quote, { y: 0, yPercent: 130 }, { yPercent: 0, duration: line, stagger, ease }, at);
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
