import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CTA } from "@/lib/cta";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Final CTA: once the section fills `openAt` of the screen, the window opens
// to the full screen over its own seconds (only --cta-open is tweened;
// globals.css turns it into the window's and the picture's transforms); it
// closes again when the scroll goes back up past that point.
// Reduced motion: none of it; the window stands open (globals.css).
export function useCtaOpen(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const { openAt, duration, ease, close } = CTA;
      const open = gsap.fromTo(
        root.querySelector('[data-cta="frame"]'),
        { "--cta-open": 0 },
        { "--cta-open": 1, duration, ease, paused: true },
      );
      ScrollTrigger.create({
        trigger: root,
        start: `top ${(1 - openAt) * 100}%`,
        onEnter: () => open.timeScale(1).play(),
        onLeaveBack: () => open.timeScale(close).reverse(),
      });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
