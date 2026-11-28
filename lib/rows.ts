import gsap from "gsap";

const BELOW = 130; // % of a row's height: hidden under its own line
const ABOVE = -130; // hidden above it

type RowTiming = { line: number; stagger: number; ease: string; close: number };

// Rows of text (components/ui/RiseRow) that rise out from under their own
// lines one after the other, and leave upwards the same way. They play in
// time, not with the scroll; on the way back they run backwards, faster.
// `delay` is in seconds.
export function rowMotion(rows: Element[], { line, stagger, ease, close }: RowTiming) {
  const go = (yPercent: number, speed: number, from: "start" | "end", delay = 0) =>
    gsap.to(rows, {
      y: 0,
      yPercent,
      ease,
      delay,
      duration: line / speed,
      stagger: { each: stagger / speed, from },
      overwrite: true,
    });
  return {
    in: (delay?: number) => go(0, 1, "start", delay), // up from below
    out: (delay?: number) => go(ABOVE, 1, "start", delay), // on up and away
    inBack: (delay?: number) => go(0, close, "end", delay), // back down from above
    outBack: (delay?: number) => go(BELOW, close, "end", delay), // back down under
  };
}
