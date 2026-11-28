import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HEADER } from "@/lib/header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// While a section with a button of its own ([data-own-cta], the final CTA)
// fills the screen, the header's button slides up out of sight; once the
// scroll leaves that section in either direction it slides back down.
// Reduced motion: it simply goes and comes back.
export function useHeaderCta(header: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const button = header.current?.querySelector<HTMLElement>("[data-header-cta]");
      const section = document.querySelector("[data-own-cta]");
      if (!button || !section) return;
      const duration = reduced ? 0 : HEADER.ctaSlide;
      // Out of sight it is also hidden, so it takes no focus.
      const slide = (out: boolean) => {
        if (!out) gsap.set(button, { visibility: "visible" });
        gsap.to(button, {
          y: out ? -(button.offsetTop + button.offsetHeight) : 0,
          duration,
          ease: HEADER.ease,
          overwrite: true,
          onComplete: () => {
            if (out) gsap.set(button, { visibility: "hidden" });
          },
        });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        // Created before the pins above that section; measured after them.
        refreshPriority: -1,
        onToggle: (self) => slide(self.isActive),
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );
}
