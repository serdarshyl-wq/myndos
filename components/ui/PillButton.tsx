type PillButtonProps = {
  label: string;
  onClick?: () => void;
  href?: string; // an external link, opened in a new tab, instead of a button
  hover?: "fill" | "clear"; // what rises on hover: obsidian, or no background at all
  className?: string; // placement and visibility
  attrs?: Record<`data-${string}`, string>;
};

const LINE = "transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";

// The site's rounded button: obsidian label on bone. Hover / focus: a line
// rises from the bottom edge, and below it the label is bone. With "fill" the
// background there is obsidian, so the colours invert along that line; with
// "clear" the bone falls away above the line too, and only the label is left.
// The overlay overhangs the button by a pixel, and the bone sits on the label
// below it rather than on the button, so the rounded clip leaves no bone rim.
export default function PillButton({ label, onClick, href, hover = "fill", className, attrs }: PillButtonProps) {
  const clear = hover === "clear";
  const style = `group inline-block overflow-hidden rounded-full font-satoshi text-base font-medium text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone ${className ?? ""}`;
  const face = (
    <>
      <span
        className={`block bg-bone px-6 py-3 ${clear ? `${LINE} [clip-path:inset(0_0_0_0)] group-hover:[clip-path:inset(0_0_100%_0)] group-focus-visible:[clip-path:inset(0_0_100%_0)]` : ""}`}
      >
        {label}
      </span>
      <span
        aria-hidden
        className={`absolute -inset-px flex items-center justify-center text-bone ${clear ? "" : "bg-obsidian"} ${LINE} [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]`}
      >
        {label}
      </span>
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={style} {...attrs}>
      {face}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={style} {...attrs}>
      {face}
    </button>
  );
}
