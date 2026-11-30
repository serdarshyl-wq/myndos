import gsap from "gsap";
import type Lenis from "lenis";

// First-visit scroll lock. The <head> script (lib/intro.ts) sets
// data-scroll-lock on <html> when the intro will play; globals.css turns that
// into overflow: hidden for native scrolling, and the Lenis instance is held
// stopped until the intro and the hero entrance have finished.
let lenis: Lenis | null = null;

export const isScrollLocked = () =>
  document.documentElement.hasAttribute("data-scroll-lock");

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (instance && isScrollLocked()) instance.stop();
}

export function unlockScroll() {
  document.documentElement.removeAttribute("data-scroll-lock");
  // The page scrolls now: no lag smoothing (components/SmoothScrollProvider).
  gsap.ticker.lagSmoothing(0);
  lenis?.start();
}

// Moves the page to y: with Lenis' own smooth scroll when it runs, else the
// browser's.
export function scrollToY(y: number, duration: number) {
  if (lenis) lenis.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

// Puts the page at y at once (a page transition, under its fog), the smooth
// scroll's own position with it. Measured first: just after a page change
// the smooth scroll still knows the old page's height, and would stop short.
export function jumpTo(y: number) {
  if (!lenis) return window.scrollTo(0, y);
  lenis.resize();
  lenis.scrollTo(y, { immediate: true, force: true });
}

// Holds the page at y, with wheel and touch scrolling stopped (Lenis blocks
// them while stopped), until releaseScroll. Section 5's slider takes the wheel
// meanwhile.
export function holdScroll(y: number) {
  if (!lenis) return;
  lenis.scrollTo(y, { immediate: true, force: true });
  lenis.stop();
}

export function releaseScroll() {
  lenis?.start();
}

// Pauses the smooth scroll while the menu is open. If something else (the
// slider) already holds it, the menu leaves it to that on closing.
let paused = false;

export function pauseScroll() {
  if (!lenis || lenis.isStopped) return;
  lenis.stop();
  paused = true;
}

export function resumeScroll() {
  if (paused) lenis?.start();
  paused = false;
}

// Resolves once the page has not scrolled for `quiet` ms and a frame has been
// drawn since: one-off heavy work (setting up the tour's 3D scene) then runs
// in a task of its own, never in the middle of a scrubbed scroll.
export function scrollStill(quiet = 150) {
  return new Promise<void>((resolve) => {
    let timer = 0;
    const still = () => {
      removeEventListener("scroll", moved);
      requestAnimationFrame(() => setTimeout(resolve));
    };
    const moved = () => {
      clearTimeout(timer);
      timer = window.setTimeout(still, quiet);
    };
    addEventListener("scroll", moved, { passive: true });
    moved();
  });
}
