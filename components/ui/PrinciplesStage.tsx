"use client";

import { useRef, type ReactNode } from "react";
import { usePrinciples } from "@/hooks/usePrinciples";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Runs the principles' scroll motion (usePrinciples) on the server-rendered
// blocks it wraps.
export default function PrinciplesStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  usePrinciples(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
