import gsap from "gsap";

const BELOW = 130; // % of a row's height: hidden under its own line
const ABOVE = -130; // hidden above it

type RowTiming = { line: number; stagger: number; ease: string; close: number };

// Rows of text (components/ui/RiseRow) that rise out from under their own
// lines one after the other, and leave upwards the same way. They play in
// time, not with the scroll; on the way back they run backwards, faster.
export function rowMotion(rows: Element[], { line, stagger, ease, close }: RowTiming) {
  const go = (yPercent: number, speed: number, from: "start" | "end") =>
    gsap.to(rows, {
      y: 0,
      yPercent,
      ease,
      duration: line / speed,
      stagger: { each: stagger / speed, from },
      overwrite: true,
    });
  return {
    in: () => go(0, 1, "start"), // up from below
    out: () => go(ABOVE, 1, "start"), // on up and away
    inBack: () => go(0, close, "end"), // back down from above
    outBack: () => go(BELOW, close, "end"), // back down under
  };
}
