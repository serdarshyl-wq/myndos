"use client";

import { useEffect, useRef, useState } from "react";
import QueuedImage from "@/components/ui/QueuedImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Photo } from "@/lib/about";

type Role = "active" | "previous" | "waiting";

// Each new photo slides in from the right edge and settles over the one before,
// which stays still underneath. Photos that are neither wait off the right edge
// and jump back there without a transition, unseen. The timer only runs while
// the slider is on screen; with reduced motion it stays on the first photo.
export default function Slider({
  slides,
  interval,
  sizes,
  label,
  className = "",
  style,
  attrs,
}: {
  slides: Photo[];
  interval: number; // ms
  sizes: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  attrs?: Record<`data-${string}`, string>; // hooks for a parent's animations
}) {
  const root = useRef<HTMLDivElement>(null);
  const [{ active, previous }, setState] = useState({ active: 0, previous: -1 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (reduced || !el) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(
          () =>
            setState(({ active }) => ({
              active: (active + 1) % slides.length,
              previous: active,
            })),
          interval,
        );
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduced, interval, slides.length]);

  const role = (i: number): Role =>
    i === active ? "active" : i === previous ? "previous" : "waiting";

  // Only the arriving photo transitions; the rest change position instantly.
  const roleClass: Record<Role, string> = {
    active:
      "z-20 translate-x-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]",
    previous: "z-10 translate-x-0",
    waiting: "z-0 translate-x-full",
  };

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      {...attrs}
      className={`overflow-hidden ${className}`}
      style={style}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== active}
          className={`absolute inset-0 ${roleClass[role(i)]}`}
        >
          {/* About's slider, on the first screen after the hero: early. */}
          <QueuedImage src={slide.src} alt={slide.alt} sizes={sizes} className="object-cover" early />
        </div>
      ))}
    </div>
  );
}
