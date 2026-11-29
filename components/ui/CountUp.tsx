"use client";

import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { COUNT_UP } from "@/lib/countUp";

const NUMBER = /(\d+(?:\.\d+)?)/;
// Where a strip of `run` digits after an empty place rests, its own digit
// showing: yPercent of the strip.
const END = (-COUNT_UP.run / (COUNT_UP.run + 1)) * 100;

// One digit's place: as wide as the digit itself (Zodiak's figures are not
// tabular), one line high whatever line it sits in (so its strip lines up
// with it), cut to that line above and below. Over it, a strip of an empty
// place and the `run` digits up to this one, resting on this one; useCountUp
// rolls it up from the empty place. The server draws it at rest.
function Digit({ digit }: { digit: number }) {
  const { run } = COUNT_UP;
  const steps = Array.from({ length: run }, (_, i) => (digit - run + 1 + i + 10) % 10);
  return (
    <span className="relative inline-block leading-none [clip-path:inset(0_-0.3em)]">
      <span className="invisible">{digit}</span>
      <span
        data-roll={END}
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        style={{ transform: `translateY(${END}%)` }}
      >
        <span className="block h-[1em]" />
        {steps.map((step, i) => (
          <span key={i} className="block h-[1em] leading-none">
            {step}
          </span>
        ))}
      </span>
    </span>
  );
}

// A figure ("≈ 300 m²", "15 × 4 m", "40.7") whose digits roll into place the
// first time it comes onto the screen (useCountUp); the rest of its text
// stands. Screen readers get the figure as text.
export default function CountUp({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  useCountUp(root, useReducedMotion());

  return (
    <>
      <span ref={root} aria-hidden>
        {text.split(NUMBER).map((part, i) =>
          i % 2
            ? [...part].map((char, j) =>
                /\d/.test(char) ? <Digit key={`${i}-${j}`} digit={Number(char)} /> : char,
              )
            : part,
        )}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
