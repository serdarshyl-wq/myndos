import { useCallback, useEffect, useMemo, useRef, type RefObject } from "react";
import { splitTimeline, swapIn } from "@/lib/villaSplitMotion";

// The site plan and the villa panel moving together (lib/villaSplitMotion):
// one timeline, played to open, reversed to close; swap() brings the panel's
// content in for another villa. Only transform and opacity.
export function useVillaSplit(
  planRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  reduced: boolean,
) {
  const timeline = useRef<gsap.core.Timeline | null>(null);
  // Read when a timeline is built: the preference is only known after
  // hydration, which may come after a villa opened on arrival.
  const still = useRef(true);

  const build = useCallback(() => {
    timeline.current?.kill();
    timeline.current = null;
    if (planRef.current && panelRef.current) timeline.current = splitTimeline(planRef.current, panelRef.current, still.current);
    return timeline.current;
  }, [planRef, panelRef]);

  // Arriving on ?villa=07: already open, no motion.
  const open = useCallback(
    async (instant = false) => {
      const tl = build();
      if (!tl) return;
      if (instant) tl.progress(1);
      else await tl.play();
    },
    [build],
  );

  const close = useCallback(async () => {
    const tl = timeline.current;
    if (!tl) return;
    await tl.reverse();
    tl.kill();
    timeline.current = null;
  }, []);

  const swap = useCallback(
    (step: 1 | -1) => {
      if (panelRef.current && !still.current) swapIn(panelRef.current, step);
    },
    [panelRef],
  );

  // The preference known (or changed) with a villa open: lay it out anew.
  useEffect(() => {
    still.current = reduced;
    const tl = timeline.current;
    if (tl && tl.progress() === 1 && !tl.reversed()) build()?.progress(1);
  }, [build, reduced]);

  return useMemo(() => ({ open, close, swap }), [open, close, swap]);
}
