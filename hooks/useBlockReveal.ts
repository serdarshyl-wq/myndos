import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BLOCK_REVEAL } from "@/lib/blockReveal";
import { rowMotion } from "@/lib/rows";
import { WHY_ROWS } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Every [data-block] under root: its photograph ([data-block-window]) opens as
// a window with the scroll (clip-path, rounded like its box; the picture itself
// stays put), and its rows rise one after the other once it is far enough up,
// sinking back when it is scrolled back below. Reduced motion: none of it;
// everything stands.
export function useBlockReveal(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const el = root.current;
      if (reduced || !el) return;
      const { inset, openAt, rowsAt } = BLOCK_REVEAL;

      for (const block of el.querySelectorAll<HTMLElement>("[data-block]")) {
        const q = gsap.utils.selector(block);
        const [frame] = q("[data-block-window]");
        if (frame) {
          const round = getComputedStyle(frame).borderTopLeftRadius;
          gsap.fromTo(
            frame,
            { clipPath: `inset(${inset}% ${inset}% ${inset}% ${inset}% round ${round})` },
            {
              clipPath: `inset(0% 0% 0% 0% round ${round})`,
              ease: "none",
              scrollTrigger: { trigger: block, start: "top bottom", end: `top ${openAt * 100}%`, scrub: true },
            },
          );
        }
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
