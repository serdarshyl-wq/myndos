import type { CSSProperties } from "react";
import RiseRow from "@/components/ui/RiseRow";
import { WHY_SLIDES } from "@/lib/constants";
import { WHY_DETAIL } from "@/lib/why";

// One slide's details: label, title, text and tags, each in its own row that
// the slider raises and lowers (useWhySlider). In the reduced-motion list the
// rows simply stand.
export default function WhyDetails({
  index,
  className,
  style,
}: {
  index: number;
  className?: string;
  style?: CSSProperties;
}) {
  const { label, lines, text, tags } = WHY_SLIDES[index];
  const { labelSize, titleSize, textSize, tagSize } = WHY_DETAIL;
  const row = `detail-${index}`;

  return (
    <div className={`text-obsidian ${className ?? ""}`} style={style}>
      <p
        className="mb-6 font-satoshi font-medium tracking-[0.3em] uppercase"
        style={{ fontSize: `${labelSize}rem` }}
      >
        <RiseRow name={row}>{label}</RiseRow>
      </p>
      <h3
        className="mb-6 font-satoshi leading-[1.05] font-medium tracking-[-0.03em]"
        style={{ fontSize: `${titleSize}vw` }}
      >
        {lines.map((line) => (
          <RiseRow key={line} name={row}>
            {line}
          </RiseRow>
        ))}
      </h3>
      <p className="mb-6 font-satoshi leading-[1.6]" style={{ fontSize: `${textSize}vw` }}>
        <RiseRow name={row}>{text}</RiseRow>
      </p>
      <p
        className="font-satoshi font-medium tracking-[0.2em] uppercase"
        style={{ fontSize: `${tagSize}rem` }}
      >
        <RiseRow name={row}>{tags.join(" · ")}</RiseRow>
      </p>
    </div>
  );
}
