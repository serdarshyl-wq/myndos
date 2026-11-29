"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRouteDraw } from "@/hooks/useRouteDraw";

// Draws the routes of the server-rendered map it wraps (useRouteDraw).
export default function RouteStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useRouteDraw(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
