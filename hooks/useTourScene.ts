import { useEffect, type RefObject } from "react";
import { tourTier } from "@/lib/device";
import type { TourScene } from "@/lib/three/tourScene";
import { TOUR_SCENE } from "@/lib/tour";
import { onTourView } from "@/lib/tourView";

// Loads three.js and the tour files only when the section comes within reach
// of the screen (never on first load), then marks the canvas ready once its
// first frame is drawn and lets the scene follow the scroll. Until then, and
// if loading fails, the render under it stays.
export function useTourScene(canvas: RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  useEffect(() => {
    const el = canvas.current;
    if (reduced || !el) return;
    let cancelled = false;
    let scene: TourScene | undefined;
    // The canvas' own size, not the window's: while the stage is pinned it
    // keeps its old size for a moment after a window resize, until
    // ScrollTrigger lays the pin out again.
    const sized = new ResizeObserver(() => scene?.resize());

    const load = async () => {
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
        if (!entry.isIntersecting) return;
        near.disconnect();
        void load();
      },
      { rootMargin: `${TOUR_SCENE.loadAhead * 100}% 0px` },
    );
    // The section, not the canvas: the small window clips the canvas, and what
    // is clipped does not count as near.
    near.observe(el.closest("section") ?? el);

    return () => {
      cancelled = true;
      near.disconnect();
      sized.disconnect();
      onTourView(null);
      scene?.dispose();
      delete el.dataset.ready;
    };
  }, [canvas, reduced]);
}
