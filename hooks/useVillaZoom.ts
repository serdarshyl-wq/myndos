import { useCallback, useMemo, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ZOOM, zoomTarget } from "@/lib/villaZoom";

// The move into a villa on the site plan (lib/villaZoom), and back. The plan
// section holds [data-zoom] (picture, outlines, label) and inside it
// [data-plot-layer] (outlines and label), which fades as the move starts.
// Only transform and opacity change.
export function useVillaZoom(plan: RefObject<HTMLElement | null>) {
  const timeline = useRef<gsap.core.Timeline | null>(null);

  const build = useCallback(
    (id: number) => {
      const root = plan.current;
      const stage = root?.querySelector("[data-zoom]");
      const layer = root?.querySelector("[data-plot-layer]");
      if (!root || !stage || !layer) return null;
      timeline.current?.kill();
      const { x, y, origin } = zoomTarget(id, root.clientWidth, root.clientHeight);
      timeline.current = gsap
        .timeline({ paused: true })
        .fromTo(
          stage,
          { x: 0, y: 0, scale: 1, transformOrigin: origin },
          { x, y, scale: ZOOM.scale, duration: ZOOM.duration, ease: ZOOM.ease },
          0,
        )
        .fromTo(layer, { autoAlpha: 1 }, { autoAlpha: 0, duration: ZOOM.layerFade, ease: "none" }, 0);
      return timeline.current;
    },
    [plan],
  );

  // In on the villa; resolves once it has arrived.
  const zoomIn = useCallback(
    async (id: number) => {
      await build(id)?.play();
    },
    [build],
  );

  // Already moved in: move onto another villa at once (the panel's arrows;
  // the film covers the plan meanwhile).
  const retarget = useCallback(
    (id: number) => {
      if (timeline.current) build(id)?.progress(1);
    },
    [build],
  );

  // Back out to the whole plan, outlines back.
  const zoomOut = useCallback(async () => {
    const played = timeline.current;
    if (!played) return;
    await played.reverse();
    played.kill();
    timeline.current = null;
  }, []);

  const zoomed = useCallback(() => timeline.current !== null, []);

  return useMemo(() => ({ zoomIn, retarget, zoomOut, zoomed }), [zoomIn, retarget, zoomOut, zoomed]);
}
