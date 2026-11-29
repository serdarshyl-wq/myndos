import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ROUTE_MOTION } from "@/lib/routeMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The map's routes are dashed; each is seen through a mask
// ([data-route-draw], a solid line along it, its length 1) that is drawn
// along the route with its dash offset, from Gümüşlük outwards, the first
// time the map comes onto the screen. The server draws the masks whole:
// with reduced motion (or without script) the routes simply stand.
export function useRouteDraw(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (reduced || !el || !contextSafe) return;
      const masks = gsap.utils.toArray<SVGPathElement>("[data-route-draw]", el);
      const { duration, ease, stagger, start } = ROUTE_MOTION;
      gsap.set(masks, { strokeDashoffset: 1 });
      const draw = contextSafe(() => {
        gsap.to(masks, { strokeDashoffset: 0, duration, ease, stagger });
      });
      ScrollTrigger.create({ trigger: el, start, once: true, onEnter: draw });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
