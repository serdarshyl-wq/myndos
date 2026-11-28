type PillButtonProps = {
  label: string;
  onClick?: () => void;
  href?: string; // an external link, opened in a new tab, instead of a button
  className?: string; // placement and visibility
  attrs?: Record<`data-${string}`, string>;
};

// The site's rounded button: obsidian label on bone. Hover / focus: obsidian
// rises from the bottom edge, and where it has risen the label is bone: the
// colours invert along one line. The overlay overhangs the button by a pixel,
// and the bone sits on the label below it rather than on the button, so the
// rounded clip leaves no bone rim.
export default function PillButton({ label, onClick, href, className, attrs }: PillButtonProps) {
  const style = `group inline-block overflow-hidden rounded-full font-satoshi text-base font-medium text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone ${className ?? ""}`;
  const face = (
    <>
      <span className="block bg-bone px-6 py-3">{label}</span>
      <span
        aria-hidden
        className="absolute -inset-px flex items-center justify-center bg-obsidian text-bone transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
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
