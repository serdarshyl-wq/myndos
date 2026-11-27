import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  HERO_ENTER_LINES,
  HERO_ENTER_LINK_LINES,
  HERO_ENTER_LINKS,
  WAVE_EASE,
} from "@/lib/constants";
import { introSkipped } from "@/lib/intro";

// Each part returns its animation, which can be awaited (GSAP tweens are thenable).
export type HeroEnter = {
  links: () => gsap.core.Timeline;
  lines: () => gsap.core.Tween;
};

// Brings in the hero's links (letters + underlines) and its text lines, which
// all start hidden. The intro outro calls the two parts at their own moments;
// when there is no intro (skipped, or after client-side navigation) both run on
// mount. Reduced motion: never runs, globals.css shows everything in place.
export function useHeroEnter(scope: RefObject<HTMLElement | null>): HeroEnter {
  const reduced = useReducedMotion();
  const { contextSafe } = useGSAP({ scope });

  const links = contextSafe(() =>
    gsap
      .timeline()
      .fromTo(
        '[data-enter="hero-link"]',
        { y: 0, yPercent: 110 },
        { yPercent: 0, ease: WAVE_EASE, ...HERO_ENTER_LINKS },
        0,
      )
      .fromTo(
        '[data-enter="hero-link-line"]',
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: "0% 50%", ...HERO_ENTER_LINK_LINES },
        0,
      ),
  ) as HeroEnter["links"];

  const lines = contextSafe(() =>
    gsap.fromTo(
      '[data-enter="hero-line"]',
      { y: 0, yPercent: 100 },
      { yPercent: 0, ...HERO_ENTER_LINES },
    ),
  ) as HeroEnter["lines"];

  useGSAP(
    () => {
      if (reduced || !introSkipped()) return;
      links();
      lines();
    },
    { scope, dependencies: [reduced] },
  );

  return { links, lines };
}
