import type { CSSProperties } from "react";
import Image from "next/image";
import RiseRow from "@/components/ui/RiseRow";
import { WHY_HARBOUR_DETAIL } from "@/lib/constants";
import { WHY_CARD, WHY_DETAIL, WHY_NEXT } from "@/lib/why";

// Section 5 part 2, beside the harbour card: the label, title, text and tags,
// each rising out from under its own row, and a small card of the next
// photograph at the bottom that comes up from below the screen at the same
// time (useWhyWindow). Reduced motion: all of it simply stands there.
export default function WhyDetails() {
  const { label, lines, text, tags } = WHY_HARBOUR_DETAIL;
  const { left, width, labelSize, titleSize, textSize, tagSize, miniWidth, miniRadius } = WHY_DETAIL;
  const column = { left, width } as CSSProperties;

  return (
    <>
      <div
        className="pointer-events-none absolute inset-y-0 flex flex-col justify-center text-obsidian"
        style={column}
      >
        <p
          className="mb-6 font-satoshi font-medium tracking-[0.3em] uppercase"
          style={{ fontSize: `${labelSize}rem` }}
        >
          <RiseRow name="detail">{label}</RiseRow>
        </p>
        <h3
          className="mb-6 font-satoshi leading-[1.05] font-medium tracking-[-0.03em]"
          style={{ fontSize: `${titleSize}vw` }}
        >
          {lines.map((line) => (
            <RiseRow key={line} name="detail">
              {line}
            </RiseRow>
          ))}
        </h3>
        <p className="mb-6 font-satoshi leading-[1.6]" style={{ fontSize: `${textSize}vw` }}>
          <RiseRow name="detail">{text}</RiseRow>
        </p>
        <p
          className="font-satoshi font-medium tracking-[0.2em] uppercase"
          style={{ fontSize: `${tagSize}rem` }}
        >
          <RiseRow name="detail">{tags.join(" · ")}</RiseRow>
        </p>
      </div>

      <div
        data-why="mini"
        className="absolute z-20 aspect-[164/170] overflow-hidden motion-safe:[transform:translateY(100svh)]"
        style={{ left, bottom: WHY_CARD.y, width: miniWidth, borderRadius: miniRadius }}
      >
        <Image src={WHY_NEXT.src} alt={WHY_NEXT.alt} fill unoptimized sizes={miniWidth} className="object-cover" />
      </div>
    </>
  );
}
