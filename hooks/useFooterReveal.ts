import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { FOOTER } from "@/lib/footer";
import { rowMotion } from "@/lib/rows";
import { WHY_ROWS } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The footer is uncovered like a curtain: while its top rises from the bottom
// of the screen to the top, its content is pushed down by as much as it rises,
// so the content holds still on the screen and the section before slides up
// off it (the footer clips its content to itself). Once its top is FOOTER.rowsAt
// down the screen the title's rows rise one after the other, in time rather
// than with the scroll, and sink back on the way up.
// Reduced motion: none of it; the footer simply follows and its title stands.
export function useFooterReveal(footer: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = footer.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);

      gsap.fromTo(
        q('[data-footer="inner"]'),
        { yPercent: -100 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true },
        },
      );

      const title = rowMotion(q('[data-row="footer"]'), WHY_ROWS);
      ScrollTrigger.create({
        trigger: root,
        start: `top ${FOOTER.rowsAt * 100}%`,
        onEnter: () => title.in(),
        onLeaveBack: () => title.outBack(),
      });
    },
    { scope: footer, dependencies: [reduced], revertOnUpdate: true },
  );
}
