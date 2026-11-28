import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { WHY_CAPTION, WHY_WINDOW } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section 5 part 2, scrubbed by scroll while the stage is pinned: the square
// window on the photograph opens to the full screen (only --why-open is
// tweened; globals.css turns it into the window's clip). Once it is fully open
// the caption's rows rise one after the other, in time rather than with the
// scroll; they sink back as soon as the window starts to close again.
// Reduced motion: none of it; the square window remains.
export function useWhyWindow(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const { grow, ease } = WHY_WINDOW;
      const { line, stagger, close } = WHY_CAPTION;

      const caption = gsap.fromTo(
        root.querySelectorAll('[data-why="row"]'),
        { y: 0, yPercent: 130 },
        { yPercent: 0, ease: WHY_CAPTION.ease, duration: line, stagger, paused: true },
      );
      const show = () => caption.timeScale(1).play();
      const hide = () => caption.timeScale(close).reverse();

      gsap.fromTo(
        root.querySelector('[data-why="window"]'),
        { "--why-open": 0 },
        {
          "--why-open": 1,
          ease,
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: `+=${grow * 100}%`,
            pin: true,
            scrub: true,
            onLeave: show,
            onEnterBack: hide,
          },
        },
      );
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
