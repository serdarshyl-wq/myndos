import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LIGHT_MOTION } from "@/lib/lightMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The light diagram, scrubbed by the scroll (no pin): the sun
// ([data-light="sun"]) turns about the glass (data-origin) through data-trail
// degrees to where the server drew it, the rays ([data-light="rays"])
// strengthen, and the azimuth label ([data-light="label"]) comes in at the
// end. Reduced motion: none of it; the server's drawing is the end state.
export function useLightPath(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const el = root.current;
      if (reduced || !el) return;
      const q = gsap.utils.selector(el);
      const [sun] = q('[data-light="sun"]');
      if (!sun) return;
      const svgOrigin = sun.dataset.origin;
      const trail = Number(sun.dataset.trail);
      const { start, end, faint, label } = LIGHT_MOTION;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: `top ${start * 100}%`, end: `top ${end * 100}%`, scrub: true },
        })
        .fromTo(sun, { rotation: -trail, svgOrigin }, { rotation: 0, svgOrigin, duration: 1 }, 0)
        .fromTo(q('[data-light="rays"]'), { opacity: faint }, { opacity: 1, duration: 1 }, 0)
        .fromTo(q('[data-light="label"]'), { opacity: 0 }, { opacity: 1, duration: label }, 1 - label);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
