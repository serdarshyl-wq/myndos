import RiseRow from "@/components/ui/RiseRow";
import { HERO_TITLE_SHADOW, WHY_HARBOUR_LABEL, WHY_HARBOUR_LINES } from "@/lib/constants";
import { WHY_CAPTION } from "@/lib/why";

// Section 5 part 2: the label and title at the bottom left of the harbour
// photograph while it fills the screen (useWhyWindow). Reduced motion: not
// shown, as the photograph never fills the screen.
export default function WhyCaption() {
  const { bottom, labelSize, titleSize } = WHY_CAPTION;

  return (
    <div
      className="pointer-events-none absolute left-8 z-20 text-bone motion-reduce:hidden"
      style={{ bottom, textShadow: HERO_TITLE_SHADOW }}
    >
      <p
        className="mb-6 font-satoshi font-medium tracking-[0.3em] uppercase"
        style={{ fontSize: `${labelSize}rem` }}
      >
        <RiseRow name="caption">{WHY_HARBOUR_LABEL}</RiseRow>
      </p>
      <h3
        className="font-satoshi leading-[0.95] font-medium tracking-[-0.04em]"
        style={{ fontSize: `${titleSize}vw` }}
      >
        {WHY_HARBOUR_LINES.map((line) => (
          <RiseRow key={line} name="caption">
            {line}
          </RiseRow>
        ))}
      </h3>
    </div>
  );
}
