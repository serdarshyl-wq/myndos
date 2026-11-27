// Splits text into one inline-block span per letter for the wave animations.
// The spans are aria-hidden: callers give the readable text once, elsewhere.
export default function Chars({
  text,
  name,
  below = false,
  enter,
}: {
  text: string;
  name: string; // data-char value the animation selects on
  below?: boolean; // start pushed below the line, ready to rise
  enter?: string; // data-enter group for a page entrance; implies `below`
}) {
  return [...text].map((char, i) => (
    <span
      key={i}
      aria-hidden
      data-char={name}
      data-enter={enter}
      className="inline-block"
      style={below || enter ? { transform: "translateY(110%)" } : undefined}
    >
      {char === " " ? " " : char}
    </span>
  ));
}
