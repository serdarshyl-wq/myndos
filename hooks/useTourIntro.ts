import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TOUR_INTRO } from "@/lib/tour";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section 3, scrubbed by scroll while the stage is pinned: the window on the
// render opens from its small frame to the full screen while the marquee
// fades, then the stage stays pinned for the tour. Only --tour-open is tweened;
// globals.css turns it into the window's and the picture's transforms.
// Reduced motion: none of it; the small window and the still strip remain.
export function useTourIntro(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const { grow, ease, marqueeOut, tour } = TOUR_INTRO;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: `+=${(grow + tour) * 100}%`,
            pin: true,
            scrub: true,
          },
        })
        .fromTo(
          q('[data-tour="frame"]'),
          { "--tour-open": 0 },
          { "--tour-open": 1, ease, duration: grow },
          0,
        )
        .to(q('[data-tour="marquee"]'), { autoAlpha: 0, duration: grow * marqueeOut }, 0)
        .to({}, { duration: tour });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
