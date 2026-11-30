"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTourMode } from "@/hooks/useTourMode";
import { useTourScene } from "@/hooks/useTourScene";
import { TOUR_SCENE } from "@/lib/tour";

// The 3D tour's canvas, under the section's opening photograph. It stays
// transparent until the scene has drawn its first frame, then fades in (seen
// only if the photograph has already gone). Reduced motion, or the image tour
// (lib/tourMode.ts): not rendered, and three.js is never loaded.
export default function TourCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const mode = useTourMode();
  const off = reduced || mode === "images";
  useTourScene(canvas, off);
  if (off) return null;

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="absolute inset-0 size-full opacity-0 transition-opacity ease-linear data-ready:opacity-100"
      style={{ transitionDuration: `${TOUR_SCENE.fade}s` }}
    />
  );
}
