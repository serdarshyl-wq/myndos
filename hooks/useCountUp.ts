import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { COUNT_UP } from "@/lib/countUp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The digit strips ([data-roll], their resting yPercent) under root: held on
// their empty place until root first comes a little way onto the screen, then
// rolled up to their digits one after the other; never again after that. The
// server draws them at rest: with reduced motion (or without script) the
// figure simply stands. Undone (unmounted, reduced motion turned on), they go
// back to rest.
export function useCountUp(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (reduced || !el || !contextSafe) return;
      const strips = gsap.utils.toArray<HTMLElement>("[data-roll]", el);
      const { duration, ease, stagger, start } = COUNT_UP;
      // y: 0 drops the server's resting translate, which GSAP would read as y.
      gsap.set(strips, { y: 0, yPercent: 0 });

      const roll = contextSafe(() => {
        gsap.to(strips, { yPercent: (_, strip: HTMLElement) => Number(strip.dataset.roll), duration, ease, stagger });
      });
      ScrollTrigger.create({ trigger: el, start, once: true, onEnter: roll });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
