import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PRINCIPLE_MOTION } from "@/lib/principles";
import { rowMotion } from "@/lib/rows";
import { WHY_ROWS } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The Architecture page's principles: each photograph opens as a window with
// the scroll (clip-path; the picture itself stays put), and the block's rows
// rise one after the other once it is far enough up, sinking back when it is
// scrolled back below. Reduced motion: none of it; everything stands.
export function usePrinciples(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const el = root.current;
      if (reduced || !el) return;
      const { inset, openAt, rowsAt } = PRINCIPLE_MOTION;

      for (const block of el.querySelectorAll<HTMLElement>("[data-principle]")) {
        const q = gsap.utils.selector(block);
        gsap.fromTo(
          q('[data-principle-window]'),
          { clipPath: `inset(${inset}% ${inset}% ${inset}% ${inset}% round 2rem)` },
          {
            clipPath: "inset(0% 0% 0% 0% round 2rem)",
            ease: "none",
            scrollTrigger: { trigger: block, start: "top bottom", end: `top ${openAt * 100}%`, scrub: true },
          },
        );
        const rows = rowMotion(q("[data-row]"), WHY_ROWS);
        ScrollTrigger.create({
          trigger: block,
          start: `top ${rowsAt * 100}%`,
          end: "max",
          onEnter: () => rows.in(),
          onLeaveBack: () => rows.outBack(),
        });
      }
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
