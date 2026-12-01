import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { COUNT_UP } from "@/lib/countUp";
import { ROUTE_MOTION } from "@/lib/routeMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The map's routes ([data-route], a layer each) are drawn from Gümüşlük
// outwards: each layer is cut off (clip-path) just right of Gümüşlük
// (data-from) and opened rightwards to its arc's end (data-to), the arcs
// running left to right, the first time the cue ([data-route-cue], the
// first distance) comes onto the screen: the same moment its number starts
// to roll (CountUp). Where the map stands above the distances, the first
// time the map ([data-route-map]) is well onto the screen. The server draws
// them whole: with reduced motion (or without script) they simply stand.
export function useRouteDraw(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (reduced || !el || !contextSafe) return;
      const layers = gsap.utils.toArray<SVGSVGElement>("[data-route]", el);
      const { duration, ease, stagger, stacked, mapStart } = ROUTE_MOTION;
      // The map above the distances: cued by the map itself.
      const above = matchMedia(stacked).matches;
      const cue = el.querySelector<HTMLElement>(above ? "[data-route-map]" : "[data-route-cue]") ?? el;
      // The share of the width cut off at the right, as an inset; the arc's
      // end is let a little past, for the line's own width.
      const cut = (share: number) => `inset(0% ${Math.max(0, (1 - share) * 100 - 1)}% 0% 0%)`;
      layers.forEach((layer) => gsap.set(layer, { clipPath: cut(Number(layer.dataset.from)) }));
      const draw = contextSafe(() => {
        gsap.to(layers, {
          clipPath: (_: number, layer: SVGSVGElement) => cut(Number(layer.dataset.to)),
          duration,
          ease,
          stagger,
        });
      });
      ScrollTrigger.create({ trigger: cue, start: above ? mapStart : COUNT_UP.start, once: true, onEnter: draw });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
