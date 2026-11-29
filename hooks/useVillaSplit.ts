import { useCallback, useEffect, useMemo, useRef, type RefObject } from "react";
import { besidePanel, panTo, splitTimeline, swapIn } from "@/lib/villaSplitMotion";

// The site plan and the villa panel moving together (lib/villaSplitMotion):
// one timeline, played to open, reversed to close, with the plan moved across
// to the open villa beside it (and on to another, smoothly, as it changes);
// swap() brings the panel's content in for another villa. Only transform and
// opacity.
export function useVillaSplit(
  planRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  reduced: boolean,
) {
  const timeline = useRef<gsap.core.Timeline | null>(null);
  // Read when a timeline is built: the preference is only known after
  // hydration, which may come after a villa opened on arrival.
  const still = useRef(true);
  const villa = useRef<number | null>(null); // the one the plan is moved to
  const panning = useRef(false); // the plan is beside the panel

  const build = useCallback(() => {
    timeline.current?.kill();
    timeline.current = null;
    panning.current = besidePanel(still.current);
    if (planRef.current && panelRef.current) timeline.current = splitTimeline(planRef.current, panelRef.current, still.current);
    return timeline.current;
  }, [planRef, panelRef]);

  const pan = useCallback(
    (id: number | null, instant = false) => {
      villa.current = id;
      if (panning.current && planRef.current) panTo(planRef.current, id, instant);
    },
    [planRef],
  );

  // Arriving on ?villa=07: already open, no motion.
  const open = useCallback(
    async (id: number, instant = false) => {
      const tl = build();
      if (!tl) return;
      pan(id, instant);
      if (instant) tl.progress(1);
      else await tl.play();
    },
    [build, pan],
  );

  const close = useCallback(async () => {
    const tl = timeline.current;
    if (!tl) return;
    pan(null);
    await tl.reverse();
    tl.kill();
    timeline.current = null;
  }, [pan]);

  const swap = useCallback(
    (step: 1 | -1, id: number) => {
      pan(id);
      if (panelRef.current && !still.current) swapIn(panelRef.current, step);
    },
    [panelRef, pan],
  );

  // The preference known (or changed) with a villa open: lay it out anew.
  useEffect(() => {
    still.current = reduced;
    const tl = timeline.current;
    if (!tl || tl.progress() < 1 || tl.reversed()) return;
    build()?.progress(1);
    pan(villa.current, true);
  }, [build, pan, reduced]);

  return useMemo(() => ({ open, close, swap }), [open, close, swap]);
}
