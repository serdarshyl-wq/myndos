import { useCallback, useMemo, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ZOOM, zoomTarget } from "@/lib/villaZoom";

// Plays the move into a villa on the site plan (lib/villaZoom), and back.
// The plan section holds [data-zoom] (picture + outlines) and [data-closeup]
// (the close picture). Only transform and opacity change. Reduced motion:
// nothing moves; the plan stays as it is.
export function useVillaZoom(plan: RefObject<HTMLElement | null>, reduced: boolean) {
  const timeline = useRef<gsap.core.Timeline | null>(null);

  const build = useCallback(
    (id: number) => {
      const root = plan.current;
      const stage = root?.querySelector("[data-zoom]");
      const closeup = root?.querySelector("[data-closeup]");
      if (!root || !stage || !closeup) return null;
      timeline.current?.kill();
      const { scale, duration } = matchMedia("(max-width: 767px)").matches ? ZOOM.mobile : ZOOM.desktop;
      const { x, y, origin } = zoomTarget(id, root.clientWidth, root.clientHeight, scale);
      const fade = duration * (1 - ZOOM.fadeAt);
      timeline.current = gsap
        .timeline({ paused: true, defaults: { ease: ZOOM.ease } })
        .fromTo(stage, { x: 0, y: 0, scale: 1, transformOrigin: origin }, { x, y, scale, duration }, 0)
        .fromTo(closeup, { autoAlpha: 0 }, { autoAlpha: 1, duration: fade, ease: "sine.inOut" }, duration - fade)
        .fromTo(
          closeup,
          { scale: ZOOM.settle.from },
          { scale: 1, duration: ZOOM.settle.duration, ease: "power2.out" },
          duration - fade,
        );
      return timeline.current;
    },
    [plan],
  );

  // In on the villa; resolves once the plan has arrived (the close picture
  // goes on settling under the opening panel).
  const zoomIn = useCallback(
    async (id: number) => {
      if (reduced) return;
      const played = build(id);
      if (!played) return;
      played.play();
      await new Promise((arrived) => gsap.delayedCall(played.getChildren()[0].duration(), arrived));
    },
    [build, reduced],
  );

  // Straight to the moved-in state on another villa (the panel's arrows, or
  // a page opened on a villa): under the close picture nothing shows.
  const jumpTo = useCallback(
    (id: number) => {
      if (!reduced) build(id)?.progress(1);
    },
    [build, reduced],
  );

  // Back out to the whole plan.
  const zoomOut = useCallback(async () => {
    const played = timeline.current;
    if (!played) return;
    await played.reverse();
    played.kill();
    timeline.current = null;
  }, []);

  return useMemo(() => ({ zoomIn, jumpTo, zoomOut }), [zoomIn, jumpTo, zoomOut]);
}
