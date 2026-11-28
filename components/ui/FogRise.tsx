"use client";

import { useRef, type ReactNode } from "react";
import { useFogRise } from "@/hooks/useFogRise";
import { FOG_RISE } from "@/lib/fog";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Wraps a section's content (its fog band first) so it rises fast at the start
// of the scroll (useFogRise). The section itself, pulled up over the one
// before, lets clicks through (pointer-events-none); only this content takes
// them, wherever it has risen to. It is hidden until the rise first places it
// (data-fog-hold, globals.css): the server lays it out where the pull puts it,
// over the section before, and it would show there for a frame on load.
export default function FogRise({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useFogRise(content, reduced, FOG_RISE);

  return (
    <div ref={content} data-fog-hold className="pointer-events-auto">
      {children}
    </div>
  );
}
