import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { FOOTER } from "@/lib/footer";
import { rowMotion } from "@/lib/rows";
import { scrollToY } from "@/lib/scroll";
import { WHY_ROWS } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The footer is uncovered like a curtain: its content is fixed to the bottom
// of the screen and shows only through the footer itself (components/Footer:
// the footer clips it), so it holds still while the section before slides up
// off it. CSS alone, in step with the scroll: moved by script against a
// phone's scroll, it trailed a frame and shook.
// Once its top is FOOTER.rowsAt down the screen the title's rows rise one
// after the other, in time rather than with the scroll, and sink back on the
// way up. A link reached with the keyboard while the footer is still partly
// below brings the page down to it.
// Reduced motion: none of it; the footer simply follows and its title stands.
export function useFooterReveal(footer: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = footer.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);

      const title = rowMotion(q('[data-row="footer"]'), WHY_ROWS);
      ScrollTrigger.create({
        trigger: root,
        start: `top ${FOOTER.rowsAt * 100}%`,
        onEnter: () => title.in(),
        onLeaveBack: () => title.outBack(),
      });

      const reveal = () => {
        const { bottom } = root.getBoundingClientRect();
        if (bottom > innerHeight + 1) scrollToY(scrollY + bottom - innerHeight, FOOTER.focusScroll);
      };
      root.addEventListener("focusin", reveal);
      return () => root.removeEventListener("focusin", reveal);
    },
    { scope: footer, dependencies: [reduced], revertOnUpdate: true },
  );
}
