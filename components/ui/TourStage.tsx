"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTourIntro } from "@/hooks/useTourIntro";

// The pinned stage of Section 3: runs the scroll story on the server-rendered
// content it wraps.
export default function TourStage({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useTourIntro(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
