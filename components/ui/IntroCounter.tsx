"use client";

import { useState } from "react";
import {
  AnimatePresence,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";

// The two low digits count; the leading "1" of 100 rises in and widens,
// so the number grows into three digits instead of jumping.
export default function IntroCounter({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const [complete, setComplete] = useState(false);
  const digits = useTransform(progress, (value) => {
    const n = Math.round(value);
    return n >= 100 ? "00" : String(n);
  });

  useMotionValueEvent(progress, "change", (value) => {
    if (Math.round(value) >= 100) setComplete(true);
  });

  return (
    <p
      aria-hidden
      className="intro-counter absolute right-8 bottom-8 flex overflow-hidden font-satoshi text-6xl leading-none font-medium tabular-nums"
    >
      <AnimatePresence initial={false}>
        {complete && (
          <m.span
            key="hundred"
            className="inline-block overflow-hidden"
            initial={{ width: 0, y: "100%" }}
            animate={{ width: "auto", y: "0%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            1
          </m.span>
        )}
      </AnimatePresence>
      <m.span>{digits}</m.span>
    </p>
  );
}
