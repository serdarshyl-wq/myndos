import RiseRow from "@/components/ui/RiseRow";
import { HERO_TITLE_SHADOW, WHY_HARBOUR_LABEL, WHY_HARBOUR_LINES } from "@/lib/constants";

// Section 5 part 2: the label and title at the bottom left of the harbour
// photograph while it fills the screen (useWhySlider). Reduced motion: not
// shown, as the photograph never fills the screen. Place and sizes:
// styles/sections/why.css.
export default function WhyCaption() {
  return (
    <div
      className="why-caption pointer-events-none absolute z-20 text-bone motion-reduce:hidden"
      style={{ textShadow: HERO_TITLE_SHADOW }}
    >
      <p className="why-caption-label mb-6 font-satoshi font-medium tracking-[0.3em] uppercase">
        <RiseRow name="caption">{WHY_HARBOUR_LABEL}</RiseRow>
      </p>
      <h3 className="why-caption-title font-satoshi leading-[0.95] font-medium tracking-[-0.04em]">
        {WHY_HARBOUR_LINES.map((line) => (
          <RiseRow key={line} name="caption">
            {line}
          </RiseRow>
        ))}
      </h3>
    </div>
  );
}
