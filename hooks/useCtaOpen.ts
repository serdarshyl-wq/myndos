import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { STACK_LAYOUTS } from "@/lib/constants";
import { CTA } from "@/lib/cta";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Final CTA: once the section fills `openAt` of the screen, the window opens
// to the full screen over its own seconds (only --cta-open is tweened;
// globals.css turns it into the window's and the picture's transforms); it
// closes again when the scroll goes back up past that point. The title's
// lines rise one after the other while it opens, and sink back with it; on an
// upright phone, where the text and the link sit in the middle of the
// photograph rather than its corners, they rise after the lines.
// Reduced motion: none of it; the window stands open (globals.css) and the
// title stands.
export function useCtaOpen(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const { openAt, duration, ease, close, lines } = CTA;
      // Built again when the screen changes layout (a phone turned).
      gsap.matchMedia(root).add(STACK_LAYOUTS, ({ conditions }) => {
        const rising = gsap.utils.toArray<Element>(
          conditions?.stacked ? '[data-cta="line"], [data-cta="rise"]' : '[data-cta="line"]',
          root,
        );
        const open = gsap
          .timeline({ paused: true })
          .fromTo(root.querySelector('[data-cta="frame"]'), { "--cta-open": 0 }, { "--cta-open": 1, duration, ease }, 0)
          // y: 0 drops the server's translateY(200%), which GSAP would read as
          // an offset of its own.
          .fromTo(
            rising,
            { y: 0, yPercent: 200 },
            { yPercent: 0, duration: lines.duration, ease: lines.ease, stagger: lines.stagger },
            duration * lines.at,
          );
        ScrollTrigger.create({
          trigger: root,
          start: `top ${(1 - openAt) * 100}%`,
          onEnter: () => open.timeScale(1).play(),
          onLeaveBack: () => open.timeScale(close).reverse(),
        });
      });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
