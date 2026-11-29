"use client";

import { useRef, type ReactNode } from "react";
import { useBlockReveal } from "@/hooks/useBlockReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Runs the blocks' scroll motion (useBlockReveal) on the server-rendered
// blocks it wraps.
export default function RevealStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useBlockReveal(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
