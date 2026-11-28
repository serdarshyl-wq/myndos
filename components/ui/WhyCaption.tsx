import { HERO_TITLE_SHADOW, WHY_HARBOUR_LABEL, WHY_HARBOUR_LINES } from "@/lib/constants";
import { WHY_CAPTION } from "@/lib/why";

// One row of the caption: clipped at its bottom edge (descenders included), so
// its text rises out from under it (useWhyWindow).
function Row({ children }: { children: string }) {
  return (
    <span className="-mb-[0.15em] block pb-[0.15em] [clip-path:inset(-0.5em_-0.1em_0)]">
      <span data-why="row" className="block" style={{ transform: "translateY(130%)" }}>
        {children}
      </span>
    </span>
  );
}

// Section 5 part 2: the label and title at the bottom left of the harbour
// photograph. Reduced motion: not shown, as the window never opens.
export default function WhyCaption() {
  const { labelSize, titleSize } = WHY_CAPTION;

  return (
    <div
      className="pointer-events-none absolute bottom-8 left-8 text-bone motion-reduce:hidden"
      style={{ textShadow: HERO_TITLE_SHADOW }}
    >
      <p
        className="mb-6 font-satoshi font-medium tracking-[0.3em] uppercase"
        style={{ fontSize: `${labelSize}rem` }}
      >
        <Row>{WHY_HARBOUR_LABEL}</Row>
      </p>
      <h3
        className="font-satoshi leading-[0.95] font-medium tracking-[-0.04em]"
        style={{ fontSize: `${titleSize}vw` }}
      >
        {WHY_HARBOUR_LINES.map((line) => (
          <Row key={line}>{line}</Row>
        ))}
      </h3>
    </div>
  );
}
