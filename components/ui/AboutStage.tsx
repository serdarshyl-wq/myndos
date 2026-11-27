"use client";

import { useRef, type ReactNode } from "react";
import { useAboutReveal } from "@/hooks/useAboutReveal";
import { useAboutStory } from "@/hooks/useAboutStory";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// The pinned About stage: runs the part 1 entrance and the scrubbed part 1 ->
// part 2 story on the server-rendered content it wraps.
export default function AboutStage({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // The pin first: triggers created after it account for its spacing.
  useAboutStory(root, reduced);
  useAboutReveal(root, reduced);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
