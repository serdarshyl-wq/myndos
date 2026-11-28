"use client";

import { useRef, type ReactNode } from "react";
import { useCtaOpen } from "@/hooks/useCtaOpen";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// The stage of the final CTA: opens its window on the server-rendered content
// it wraps (useCtaOpen).
export default function CtaStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useCtaOpen(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
