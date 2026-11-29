"use client";

import { useRef, type ReactNode } from "react";
import { useLightPath } from "@/hooks/useLightPath";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Runs the light diagram's scroll motion (useLightPath) on the
// server-rendered drawing it wraps.
export default function LightStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useLightPath(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
