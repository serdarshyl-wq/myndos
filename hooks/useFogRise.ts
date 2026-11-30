import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { fogRiseLength, fogWay, type FogRise } from "@/lib/fog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// A section that rises over the one before it, its band of fog first. The fog
// first comes up most of the way, smoothly, over a short stretch of scroll;
// the rest of the way follows the scroll one to one. Only the content moves
// (a transform on `content`); its parent, the section, keeps its place in the
// flow and is what the scroll is measured against. Until the rise starts the
// content is held just below the screen.
// Once risen the transform is removed: pins inside the content need no
// transformed ancestor. During a ScrollTrigger refresh it is removed too, so
// the triggers inside measure the content where it will be.
// Reduced motion: none of it.
export function useFogRise(content: RefObject<HTMLElement | null>, reduced: boolean, rise: FogRise) {
  useLateGSAP(
    () => {
      const el = content.current;
      const section = el?.parentElement;
      if (reduced || !el || !section) return;
      const ease = gsap.parseEase(rise.ease);

      // Scroll since the section's top reached the bottom of the screen -> offset.
      const offsetAt = (scrolled: number) => {
        const way = fogWay();
        const first = rise.first * innerHeight;
        const length = fogRiseLength(rise);
        const u = scrolled - (way - length); // scroll since the rise began
        // Not reached yet: left where it is, below the screen.
        if (scrolled <= 0) return 0;
        if (u < 0) return scrolled; // held just below the screen
        if (u >= length) return 0;
        const risen = u < first ? rise.to * way * ease(u / first) : rise.to * way + (u - first);
        return u - risen + (way - length);
      };

      const placeBy = (self: ScrollTrigger) => {
        const y = offsetAt(self.scroll() - self.start);
        if (y === 0) gsap.set(el, { clearProps: "transform" });
        else gsap.set(el, { y });
      };
      const reset = () => gsap.set(el, { clearProps: "transform" });
      // onUpdate can fire while the trigger is still being created.
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: () => `+=${fogWay()}`,
        onUpdate: placeBy,
      });
      const place = () => placeBy(trigger);

      ScrollTrigger.addEventListener("refreshInit", reset);
      ScrollTrigger.addEventListener("refresh", place);
      place();
      // Placed: it may show now (FogRise).
      el.removeAttribute("data-fog-hold");

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", reset);
        ScrollTrigger.removeEventListener("refresh", place);
      };
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );
}
