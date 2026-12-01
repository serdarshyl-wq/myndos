import type { CSSProperties } from "react";
import QueuedImage from "@/components/ui/QueuedImage";
import WhyCaption from "@/components/ui/WhyCaption";
import WhyDetails from "@/components/ui/WhyDetails";
import WhyStage from "@/components/ui/WhyStage";
import { WHY_SLIDES, layoutSizes } from "@/lib/constants";
import { WHY_COLUMN_LEFT, WHY_DETAIL, WHY_SLIDER, WHY_WINDOW } from "@/lib/why";

// The server places the first card full screen behind its square window and
// the others just below the screen at the bottom right; from then on
// useWhySlider places them all.
const { big, small } = WHY_SLIDER;
const BELOW: CSSProperties = {
  left: WHY_COLUMN_LEFT,
  top: `calc(100lvh + ${big.inset}rem)`,
  width: `${small.width * 100}vw`,
  aspectRatio: small.aspect,
  borderRadius: small.radius,
};
const WINDOW = {
  inset: 0,
  "--why-side": WHY_WINDOW.side,
  "--why-radius": `${WHY_WINDOW.radius}px`,
} as CSSProperties;

// Section 5 part 2: the slider. Cards over the details; the caption over all.
// Reduced motion: not shown (WhyStack instead).
export default function WhySlider() {
  return (
    <WhyStage className="why-stage relative overflow-hidden bg-bone motion-reduce:hidden">
      {/* The screen the browser bar leaves free, a gutter in from each side:
          the slider's stacked layout on an upright phone is measured on it. */}
      <div data-why="free" aria-hidden className="invisible absolute inset-x-gutter top-0 h-svh" />
      {WHY_SLIDES.map((slide, i) => (
        <WhyDetails
          key={slide.image}
          index={i}
          className="pointer-events-none absolute inset-y-0 flex flex-col justify-center"
          style={{ left: WHY_COLUMN_LEFT, width: WHY_DETAIL.width }}
          attrs={{ "data-why": "details" }}
        />
      ))}
      {WHY_SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          data-why="card"
          data-window={i === 0 ? "" : undefined}
          className="absolute z-10 overflow-hidden"
          style={i === 0 ? WINDOW : BELOW}
        >
          {/* The first starts full screen; the others are at most the big
              card, across an upright phone. */}
          <QueuedImage
            src={slide.image}
            alt={slide.alt}
            sizes={i === 0 ? "max(100vw, 179vh)" : layoutSizes(`${big.width * 100}vw`, "100vw")}
            className="object-cover"
            phoneCut={i === 0 ? "screen" : undefined}
          />
        </div>
      ))}
      <WhyCaption />
    </WhyStage>
  );
}
