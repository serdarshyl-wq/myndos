import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { SURROUNDINGS } from "@/lib/surroundings";
import { fogRiseLength } from "@/lib/fog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section 4, scrubbed by scroll while the stage is pinned: the photograph card
// slides from the right half to the left one, over the first text card. Inside
// it the second photograph comes in from the top as the first leaves at the
// bottom, and the second text card rises from below into the right half.
// Reduced motion: none of it; the slides stand one under the other.
export function useSurroundings(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const photos = q('[data-surround="photo"]');
      const [card] = q('[data-surround="card"]');
      if (!photos.length || !card) return;
      const { pin, hold, ease, cardEase, lag } = SURROUNDINGS;
      const move = 1 - 2 * hold;
      // From the right half to the left one, whose margin mirrors the right
      // one: the width of a half plus the gap.
      const across = () => {
        const { offsetLeft, offsetWidth } = photos[0];
        return 2 * offsetLeft + offsetWidth - root.clientWidth;
      };

      // The stage stays pinned after the change of slide, for as long as the
      // next section takes to rise over it (useFogRise).
      const pinned = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${innerHeight * pin + fogRiseLength()}`,
        pin: true,
      });
      const spacer = pinned.pin?.parentElement ?? root;

      gsap
        .timeline({
          defaults: { ease, duration: move },
          scrollTrigger: {
            trigger: spacer,
            start: "top top",
            end: `+=${pin * 100}%`,
            scrub: lag,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(photos, { x: 0 }, { x: () => -across() }, hold)
        .fromTo(q('[data-surround="photo-out"]'), { y: 0, yPercent: 0 }, { yPercent: 100 }, hold)
        .fromTo(q('[data-surround="photo-in"]'), { y: 0, yPercent: -100 }, { yPercent: 0 }, hold)
        .fromTo(card, { y: 0, yPercent: 110 }, { yPercent: 0, ease: cardEase }, hold)
        .to({}, { duration: hold });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
