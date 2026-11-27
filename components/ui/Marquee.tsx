import type { CSSProperties } from "react";

type Props = {
  text: string;
  separator: string;
  repeat: number; // per half; one half must be wider than the screen
  className?: string;
  style?: CSSProperties;
  attrs?: Record<`data-${string}`, string>;
};

// An endless strip of one phrase. Two identical halves side by side; the track
// slides left by exactly one half (globals.css: marquee), so the loop has no
// seam. Reduced motion: the strip stands still.
export default function Marquee({ text, separator, repeat, className, style, attrs }: Props) {
  return (
    <p className={className} style={style} {...attrs}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex w-max whitespace-nowrap motion-safe:animate-marquee">
        {[0, 1].map((half) => (
          <span key={half} className="flex shrink-0">
            {Array.from({ length: repeat }, (_, i) => (
              <span key={i}>
                {text}&nbsp;{separator}&nbsp;
              </span>
            ))}
          </span>
        ))}
      </span>
    </p>
  );
}
