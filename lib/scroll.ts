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

// Waiting for the lock to lift (scrollUnlocked).
const unlockWaiters: (() => void)[] = [];

export function unlockScroll() {
  document.documentElement.removeAttribute("data-scroll-lock");
  // The page scrolls now: no lag smoothing (components/SmoothScrollProvider).
  gsap.ticker.lagSmoothing(0);
  lenis?.start();
  for (const resolve of unlockWaiters.splice(0)) resolve();
}

// Resolves once the page has not scrolled for `quiet` ms, or after `max` ms
// whatever it does, and a frame has been drawn since: a heavy step that cannot
// be split (the tour's reflections) lands in a pause of the scroll if one comes.
export function scrollPause(quiet: number, max: number) {
  return new Promise<void>((resolve) => {
    let timer = 0;
    const go = () => {
      clearTimeout(timer);
      clearTimeout(limit);
      removeEventListener("scroll", moved);
      requestAnimationFrame(() => setTimeout(resolve));
    };
    const moved = () => {
      clearTimeout(timer);
      timer = window.setTimeout(go, quiet);
    };
    const limit = window.setTimeout(go, max);
    addEventListener("scroll", moved, { passive: true });
    moved();
  });
}

// Resolves once the intro has finished and the page scrolls (at once when it
// already does): heavy one-off work (the tour's 3D scene) never takes the
// intro's frames.
export const scrollUnlocked = () =>
  isScrollLocked()
    ? new Promise<void>((resolve) => unlockWaiters.push(resolve))
    : Promise.resolve();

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
