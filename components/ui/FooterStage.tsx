"use client";

import { useRef, type ReactNode } from "react";
import { useFooterReveal } from "@/hooks/useFooterReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// The footer element, round the server-rendered content it uncovers as the
// page scrolls onto it (useFooterReveal): plays its title and keeps keyboard
// focus in view.
export default function FooterStage({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useFooterReveal(root, reduced);

  return (
    <footer ref={root} className={className}>
      {children}
    </footer>
  );
}
