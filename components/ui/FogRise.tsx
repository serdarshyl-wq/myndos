"use client";

import { useRef, type ReactNode } from "react";
import { useFogRise } from "@/hooks/useFogRise";
import { FOG_RISE } from "@/lib/fog";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Wraps a section's content (its fog band first) so it rises fast at the start
// of the scroll (useFogRise).
export default function FogRise({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useFogRise(content, reduced, FOG_RISE);

  return (
    <div ref={content}>
      {children}
    </div>
  );
}
