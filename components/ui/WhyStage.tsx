"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWhySlider } from "@/hooks/useWhySlider";

// The pinned stage of Section 5 part 2, the slider: runs the scroll story and
// the steps on the server-rendered content it wraps.
export default function WhyStage({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useWhySlider(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
