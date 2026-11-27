// Splits text into one inline-block span per letter for the wave animations.
// The spans are aria-hidden: callers give the readable text once, elsewhere.
export default function Chars({
  text,
  name,
  below = false,
}: {
  text: string;
  name: string; // data-char value the animation selects on
  below?: boolean; // start pushed below the line, ready to rise
}) {
  return [...text].map((char, i) => (
    <span
      key={i}
      aria-hidden
      data-char={name}
      className="inline-block"
      style={below ? { transform: "translateY(110%)" } : undefined}
    >
      {char === " " ? " " : char}
    </span>
  ));
}
