import type { CSSProperties } from "react";
import { SURROUNDINGS } from "@/lib/surroundings";

type Props = {
  title: string[]; // one entry per line
  text: string;
  className?: string; // position and colours
  style?: CSSProperties;
  attrs?: Record<`data-${string}`, string>;
};

// A text card of Section 4: the title top left, the short text bottom right.
export default function SurroundingsCard({ title, text, className, style, attrs }: Props) {
  const { titleSize, textSize, textWidth } = SURROUNDINGS;

  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-[2rem] p-10 ${className ?? ""}`}
      style={style}
      {...attrs}
    >
      <h3 className="font-satoshi leading-[1.02] font-medium" style={{ fontSize: `${titleSize}vw` }}>
        {title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h3>
      <p
        className="self-end font-satoshi leading-[1.45]"
        style={{ fontSize: `${textSize}vw`, width: `${textWidth}vw` }}
      >
        {text}
      </p>
    </div>
  );
}
