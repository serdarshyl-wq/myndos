import type { CSSProperties } from "react";
import RiseRow from "@/components/ui/RiseRow";
import { WHY_SLIDES } from "@/lib/constants";

// One slide's details: label, title, text and tags, each in its own row that
// the slider raises and lowers (useWhySlider). In the reduced-motion list the
// rows simply stand. Sizes: styles/sections/why.css.
export default function WhyDetails({
  index,
  className,
  style,
  attrs,
}: {
  index: number;
  className?: string;
  style?: CSSProperties;
  attrs?: Record<`data-${string}`, string>;
}) {
  const { label, lines, text, tags } = WHY_SLIDES[index];
  const row = `detail-${index}`;

  return (
    <div className={`text-obsidian ${className ?? ""}`} style={style} {...attrs}>
      <p className="why-detail-row why-detail-label font-satoshi font-medium tracking-[0.3em] uppercase">
        <RiseRow name={row}>{label}</RiseRow>
      </p>
      <h3 className="why-detail-row why-detail-title font-satoshi leading-[1.05] font-medium tracking-[-0.03em]">
        {lines.map((line) => (
          <RiseRow key={line} name={row}>
            {line}
          </RiseRow>
        ))}
      </h3>
      <p className="why-detail-row why-detail-text font-satoshi leading-[1.6]">
        <RiseRow name={row}>{text}</RiseRow>
      </p>
      <p className="why-detail-tags font-satoshi font-medium tracking-[0.2em] uppercase">
        <RiseRow name={row}>{tags.join(" · ")}</RiseRow>
      </p>
    </div>
  );
}
