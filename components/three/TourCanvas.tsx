"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTourScene } from "@/hooks/useTourScene";
import { TOUR_SCENE } from "@/lib/tour";

// The 3D tour's canvas, laid exactly over the tour_start render. It stays
// transparent until the scene has drawn its first frame, then fades in over
// the render. Reduced motion: not rendered, and three.js is never loaded.
export default function TourCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useTourScene(canvas, reduced);
  if (reduced) return null;

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="absolute inset-0 size-full opacity-0 transition-opacity ease-linear data-ready:opacity-100"
      style={{ transitionDuration: `${TOUR_SCENE.fade}s` }}
    />
  );
}
