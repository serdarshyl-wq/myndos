import type Lenis from "lenis";

// First-visit scroll lock. The <head> script (lib/intro.ts) sets
// data-scroll-lock on <html> when the intro will play; globals.css turns that
// into overflow: hidden for native scrolling, and the Lenis instance is held
// stopped until the intro and the hero entrance have finished.
let lenis: Lenis | null = null;

const isLocked = () =>
  document.documentElement.hasAttribute("data-scroll-lock");

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (instance && isLocked()) instance.stop();
}

export function unlockScroll() {
  document.documentElement.removeAttribute("data-scroll-lock");
  lenis?.start();
}

// Moves the page to y: with Lenis' own smooth scroll when it runs, else the
// browser's.
export function scrollToY(y: number, duration: number) {
  if (lenis) lenis.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: "smooth" });
}
