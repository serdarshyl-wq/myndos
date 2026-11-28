"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWhyWindow } from "@/hooks/useWhyWindow";

// The pinned stage of Section 5 part 2: runs the scroll story on the
// server-rendered content it wraps.
export default function WhyStage({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useWhyWindow(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
