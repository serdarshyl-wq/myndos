"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSurroundings } from "@/hooks/useSurroundings";

// The pinned stage of Section 4: runs the change of slide on the
// server-rendered cards it wraps.
export default function SurroundingsStage({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useSurroundings(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
