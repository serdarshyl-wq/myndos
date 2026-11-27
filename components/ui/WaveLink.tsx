"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Chars from "@/components/ui/Chars";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LINK_LINE, WAVE_EASE, WAVE_LINK } from "@/lib/constants";

gsap.registerPlugin(useGSAP);

type Props = {
  href: string;
  label: string;
  external?: boolean; // opens in a new tab, plain <a>
  className?: string;
};

// Underlined text link used across the site. Hover / focus: the resting line
// leaves to the right while a new one draws in from the left, and the label is
// replaced by the same letters rising in the intro logo's wave.
// With reduced motion it stays a plain underlined link.
export default function WaveLink({
  href,
  label,
  external = false,
  className = "",
}: Props) {
  const root = useRef<HTMLAnchorElement>(null);
  const hover = useRef<gsap.core.Timeline | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      hover.current = gsap
        .timeline({ paused: true })
        .to(
          '[data-line="rest"]',
          { scaleX: 0, transformOrigin: "100% 50%", ...LINK_LINE },
          0,
        )
        .fromTo(
          '[data-line="hover"]',
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "0% 50%", ...LINK_LINE },
          0,
        )
        .to('[data-char="out"]', { yPercent: -110, ease: "power3.in", ...WAVE_LINK }, 0)
        .fromTo(
          '[data-char="in"]',
          { y: 0, yPercent: 110 },
          { yPercent: 0, ease: WAVE_EASE, ...WAVE_LINK },
          0,
        );
      return () => {
        hover.current = null;
      };
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const handlers = {
    onMouseEnter: () => hover.current?.play(),
    onMouseLeave: () => hover.current?.reverse(),
    onFocus: () => hover.current?.play(),
    onBlur: () => hover.current?.reverse(),
  };
  const classes = `inline-block ${className}`;

  const body = (
    <>
      <span className="sr-only">{label}</span>
      {/* Clips the letters at the top and bottom of their own line. */}
      <span className="relative block overflow-hidden">
        <span className="block">
          <Chars text={label} name="out" />
        </span>
        <span className="absolute inset-0">
          <Chars text={label} name="in" below />
        </span>
      </span>
      <span aria-hidden className="relative mt-[0.45em] block h-px">
        <span data-line="rest" className="absolute inset-0 bg-current" />
        <span
          data-line="hover"
          className="absolute inset-0 bg-current"
          style={{ transform: "scaleX(0)" }}
        />
      </span>
    </>
  );

  return external ? (
    <a
      ref={root}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      {...handlers}
    >
      {body}
    </a>
  ) : (
    <Link ref={root} href={href} className={classes} {...handlers}>
      {body}
    </Link>
  );
}
