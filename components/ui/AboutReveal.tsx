"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ABOUT_REVEAL } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Plays About's entrance every time its content comes into view, from above or
// below:
//   [data-reveal="heading"] grows from small to its size,
//   [data-reveal="card"]    fades in, rising and growing from its bottom edge,
//   [data-reveal="slider"]  fades in.
// It rewinds to the hidden start only once the content is fully off screen, so
// nothing vanishes while still visible.
// The hidden start is set here, not in CSS: the content sits more than a
// screen below the hero on load, so it is never seen before this runs, and
// without JS or with reduced motion everything simply shows in place.
export default function AboutReveal({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const { start, end, heading, cards, slider } = ABOUT_REVEAL;
      const reveal = gsap
        .timeline({ paused: true })
        .from('[data-reveal="heading"]', { scale: heading.scale, ...heading.tween }, 0)
        .from(
          '[data-reveal="card"]',
          {
            autoAlpha: 0,
            scale: cards.scale,
            yPercent: cards.yPercent,
            transformOrigin: "50% 100%",
            ...cards.tween,
          },
          cards.at,
        )
        .from('[data-reveal="slider"]', { autoAlpha: 0, ...slider.tween }, slider.at);

      const replay = () => reveal.restart();
      const rewind = () => reveal.pause(0);
      // Play: well inside the screen, scrolling down or back up.
      ScrollTrigger.create({
        trigger: root.current,
        start,
        end,
        onEnter: replay,
        onEnterBack: replay,
      });
      // Rewind: only when the content has left the screen entirely.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onLeave: rewind,
        onLeaveBack: rewind,
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={className} style={style}>
      {children}
    </div>
  );
}
