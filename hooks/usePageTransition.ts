import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TRANSITION } from "@/lib/transition";

gsap.registerPlugin(useGSAP);

export type PageTransition = {
  // Brings the fog over the screen and the name up; calls `covered` once the
  // screen is hidden (the name may still be rising). Ends when the name is up.
  cover: (covered: () => void) => gsap.core.Timeline;
  // Takes the fog and the name away; ends with the overlay put away.
  reveal: () => gsap.core.Timeline;
};

// The page transition's motion (lib/transition.ts) on its overlay
// (components/ui/TransitionFog.tsx): each [data-sheet] (a band of fog, a
// screen of bone, the band again upside down) starts just below the screen.
// Covering, it rises until its bone fills the screen; revealing, it goes on up
// until it has left. Only transforms and opacity. The overlay takes clicks
// (and so holds the page still) only while it plays. Reduced motion: a fade
// through bone ([data-fade]) instead.
export function usePageTransition(root: RefObject<HTMLElement | null>, reduced: boolean): PageTransition {
  const { contextSafe } = useGSAP({ scope: root, dependencies: [reduced], revertOnUpdate: true });
  const { cover, lead, ease, nameAt, name, nameSpread, nameEase, reveal, nameDrift, fade } = TRANSITION;

  const parts = () => {
    const el = root.current!;
    return {
      el,
      sheets: gsap.utils.toArray<HTMLElement>("[data-sheet]", el),
      // How far up a sheet's bone lies: its first band's height.
      band: (sheet: HTMLElement) => (sheet.firstElementChild as HTMLElement).offsetHeight,
    };
  };

  return {
    cover: contextSafe((covered: () => void) => {
      const { el, sheets, band } = parts();
      const show = gsap.timeline().set(el, { visibility: "visible", pointerEvents: "auto" });
      if (reduced)
        return show.fromTo("[data-fade]", { opacity: 0 }, { opacity: 1, duration: fade, ease: "none" }).call(covered);
      return show
        .set("[data-name]", { y: 0, autoAlpha: 1 })
        .fromTo(
          sheets,
          { y: 0 },
          { y: (_: number, sheet: HTMLElement) => -(el.clientHeight + band(sheet)), duration: cover - lead, ease, stagger: lead },
          0,
        )
        .fromTo(
          "[data-char='page-name']",
          { y: 0, yPercent: 130 },
          { yPercent: 0, duration: name, ease: nameEase, stagger: { amount: nameSpread } },
          nameAt,
        )
        .call(covered, undefined, cover);
    }) as PageTransition["cover"],

    reveal: contextSafe(() => {
      const { el, sheets } = parts();
      const away = gsap.timeline({ onComplete: () => void gsap.set(el, { visibility: "hidden", pointerEvents: "none" }) });
      if (reduced) return away.to("[data-fade]", { opacity: 0, duration: fade, ease: "none" });
      return away
        .to(
          sheets,
          { y: (_: number, sheet: HTMLElement) => -(el.clientHeight + sheet.offsetHeight), duration: reveal - lead, ease, stagger: lead },
          0,
        )
        .to("[data-name]", { y: () => -nameDrift * el.clientHeight, autoAlpha: 0, duration: reveal, ease }, 0);
    }) as PageTransition["reveal"],
  };
}
