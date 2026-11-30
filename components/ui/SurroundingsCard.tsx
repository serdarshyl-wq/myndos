import type { CSSProperties } from "react";

type Props = {
  title: string[]; // one entry per line
  text: string;
  className?: string; // position and colours
  style?: CSSProperties;
  attrs?: Record<`data-${string}`, string>;
};

// A text card of Section 4: the title top left, the short text bottom right.
// Sizes: styles/sections/surroundings.css.
export default function SurroundingsCard({ title, text, className, style, attrs }: Props) {
  return (
    <div
      className={`surround-card flex flex-col justify-between overflow-hidden rounded-[2rem] ${className ?? ""}`}
      style={style}
      {...attrs}
    >
      <h3 className="surround-title font-satoshi leading-[1.02] font-medium">
        {title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h3>
      <p className="surround-text self-end font-satoshi leading-[1.45]">{text}</p>
    </div>
  );
}
