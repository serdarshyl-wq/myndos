import { useEffect, type RefObject } from "react";
import { tourTier } from "@/lib/device";
import { scrollUnlocked } from "@/lib/scroll";
import { queueSetup } from "@/lib/setupQueue";
import type { TourScene } from "@/lib/three/tourScene";
import { TOUR_FIRST_MOVES, TOUR_SCENE } from "@/lib/tour";
import { onTourView } from "@/lib/tourView";

// Loads three.js and the tour files on the visitor's first move (pointer,
// wheel, key or scroll), or at the latest when the section comes within reach
// of the screen; never on its own, so not while a page load is measured. While
// the intro plays it waits for its end, so the intro keeps its frames. Then
// marks the canvas ready once its first frame is drawn and lets the scene
// follow the scroll. Until then, and if loading fails, the render under it stays.
export function useTourScene(canvas: RefObject<HTMLCanvasElement | null>, off: boolean) {
  useEffect(() => {
    const el = canvas.current;
    if (off || !el) return;
    let started = false;
    let cancelled = false;
    let scene: TourScene | undefined;
    // The canvas' own size, not the window's: while the stage is pinned it
    // keeps its old size for a moment after a window resize, until
    // ScrollTrigger lays the pin out again.
    const sized = new ResizeObserver(() => scene?.resize());

    const load = async () => {
      if (started) return;
      started = true;
      stop();
      await scrollUnlocked();
      if (cancelled) return;
      const { createTourScene } = await import("@/lib/three/tourScene");
      const created = await createTourScene(el, tourTier());
      if (cancelled) return created.dispose();
      scene = created;
      sized.observe(el);
      onTourView(created.setView);
      el.dataset.ready = "";
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void load();
      },
      { rootMargin: `${TOUR_SCENE.loadAhead * 100}% 0px` },
    );
    // The section, not the canvas: the small window clips the canvas, and what
    // is clipped does not count as near. Watched only once the sections above
    // have set up (lib/setupQueue): until About's pin is in, the page is short
    // and the tour would count as near on load.
    const watch = queueSetup(() => near.observe(el.closest("section") ?? el));
    for (const type of TOUR_FIRST_MOVES) addEventListener(type, load, { once: true, passive: true });
    function stop() {
      watch();
      near.disconnect();
      for (const type of TOUR_FIRST_MOVES) removeEventListener(type, load);
    }

    return () => {
      cancelled = true;
      stop();
      sized.disconnect();
      onTourView(null);
      scene?.dispose();
      delete el.dataset.ready;
    };
  }, [canvas, off]);
}
