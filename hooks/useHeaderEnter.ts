import type { RefObject } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HEADER } from "@/lib/header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The header waits above the screen. The first scroll brings it down while the
// hero's large logo shrinks and flies into the header logo's place, where the
// header's own logo takes over. On the way back up it all runs backwards
// once the scroll comes within HEADER.backAt of the top.
// It plays in time, not with the scroll. Without a hero logo (another page)
// the header simply stands. The header stays from page to page: it is set
// up again on every page (the home page, come back to, starts with the header
// above and the logo at rest in the hero). Reduced motion: none of it; the
// header stands.
export function useHeaderEnter(header: RefObject<HTMLElement | null>, reduced: boolean) {
  const page = usePathname();

  useGSAP(
    () => {
      const bar = header.current;
      const slot = bar?.querySelector<HTMLElement>("[data-header-logo]");
      // Next keeps the pages left behind in the document, hidden: only a hero
      // logo on the page shown counts.
      const heroLogo = [...document.querySelectorAll<HTMLElement>("[data-hero-logo]")].find(
        (logo) => logo.getClientRects().length > 0,
      );
      if (reduced || !bar || !slot) return;
      if (!heroLogo) {
        gsap.set(bar, { y: 0, yPercent: 0 });
        gsap.set(slot, { autoAlpha: 1 });
        return;
      }
      const { duration, ease, backAt } = HEADER;
      // Measured from the logo at rest; the slot sits in the header, which is
      // fixed at the top, so its offsets are its place on the screen.
      const from = () => heroLogo.getBoundingClientRect();

      const enter = gsap
        .timeline({ paused: true, defaults: { duration, ease } })
        // y: 0 drops the server's translateY(-100%), which GSAP would read as
        // an offset of its own.
        .fromTo(bar, { y: 0, yPercent: -100 }, { yPercent: 0 }, 0)
        .fromTo(
          heroLogo,
          { x: 0, y: 0, scale: 1 },
          {
            x: () => slot.offsetLeft - from().left,
            y: () => slot.offsetTop - from().top,
            scale: () => slot.offsetWidth / heroLogo.offsetWidth,
            transformOrigin: "0 0",
            // The hero logo belongs to the hero, which may not be hydrated yet:
            // nothing is written on it until the flight starts.
            immediateRender: false,
          },
          0,
        )
        .set(heroLogo, { autoAlpha: 0 })
        .set(slot, { autoAlpha: 1 }, "<");

      const show = () => {
        // A fresh flight from wherever the logo now rests.
        if (enter.progress() === 0) enter.invalidate();
        enter.play();
      };
      const hide = () => enter.reverse();

      ScrollTrigger.create({ start: 1, end: "max", onEnter: show, onLeaveBack: hide });
      // Back up near the top it goes without waiting for the very top; and if
      // the scroll turns down again before reaching it, it comes back.
      ScrollTrigger.create({
        start: () => backAt * innerHeight,
        end: "max",
        onEnter: show,
        onLeaveBack: hide,
      });
    },
    { dependencies: [reduced, page], revertOnUpdate: true },
  );
}
