"use client";

import { useRef, type FocusEvent, type PointerEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Chars from "@/components/ui/Chars";
import TransitionLink from "@/components/ui/TransitionLink";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  LINK_LINE,
  LINK_LINE_LAG,
  WAVE_EASE,
  WAVE_LINK,
} from "@/lib/constants";

gsap.registerPlugin(useGSAP);

type Props = {
  href: string;
  label: string;
  external?: boolean; // opens in a new tab, plain <a>
  author?: boolean; // external, and the site of the page's author (rel="author")
  enter?: string; // data-enter group: the label starts hidden for a page entrance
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
  author = false,
  enter,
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
        // Started together the two lines always add up to one full line and the
        // motion is invisible; the short lag opens a gap that runs left to right.
        .fromTo(
          '[data-line="hover"]',
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "0% 50%", ...LINK_LINE },
          LINK_LINE_LAG,
        )
        // Both rows move by the same 110 % with the same ease, timing and
        // stagger, so each new letter pushes its old twin out of the top.
        // immediateRender off: the paused timeline must not reveal a label
        // that is still waiting for its page entrance.
        .fromTo(
          '[data-char="out"]',
          { y: 0, yPercent: 0 },
          { yPercent: -110, ease: WAVE_EASE, ...WAVE_LINK, immediateRender: false },
          0,
        )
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

  // No hover on touch: a tap fires enter and focus too, so only a mouse and
  // keyboard focus play it.
  const handlers = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === "mouse") hover.current?.play();
    },
    onPointerLeave: () => hover.current?.reverse(),
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (event.currentTarget.matches(":focus-visible")) hover.current?.play();
    },
    onBlur: () => hover.current?.reverse(),
  };
  const classes = `inline-block ${className}`;

  const body = (
    <>
      <span className="sr-only">{label}</span>
      {/* Clips the letters at the top and bottom of their own line. */}
      <span className="relative block overflow-hidden">
        <span className="block">
          <Chars text={label} name="out" enter={enter} />
        </span>
        <span className="absolute inset-0">
          <Chars text={label} name="in" below />
        </span>
      </span>
      <span aria-hidden className="relative mt-[0.45em] block h-px">
        <span
          data-line="rest"
          data-enter={enter ? `${enter}-line` : undefined}
          className="absolute inset-0 origin-left bg-current"
          style={enter ? { transform: "scaleX(0)" } : undefined}
        />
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
      rel={author ? "author noopener noreferrer" : "noopener noreferrer"}
      className={classes}
      {...handlers}
    >
      {body}
    </a>
  ) : (
    <TransitionLink ref={root} href={href} className={classes} {...handlers}>
      {body}
    </TransitionLink>
  );
}
