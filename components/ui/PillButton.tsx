import TransitionLink from "@/components/ui/TransitionLink";

type PillButtonProps = {
  label: string;
  onClick?: () => void;
  href?: string; // a page of the site, instead of a button
  hover?: "fill" | "clear"; // what rises on hover: obsidian, or no background at all
  className?: string; // placement and visibility
  attrs?: Record<`data-${string}`, string>;
};

type Tone = "light" | "dark";

// A rounded button on the bone page, around a PillFace.
export const PILL =
  "group relative overflow-hidden rounded-full border font-satoshi text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian";

const LINE = "transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";
const FACE: Record<Tone, string> = { light: "bg-bone text-obsidian", dark: "bg-obsidian text-bone" };
// Light: it overhangs the button by a pixel (over any border), so the rounded
// clip leaves no bone rim. Dark: it stays inside, so the obsidian border
// still draws the button on the bone page.
const RISE: Record<Tone, string> = { light: "-inset-px bg-obsidian text-bone", dark: "inset-0 bg-bone text-obsidian" };

// The site's pill hover, shared by every rounded button: on hover / focus a
// line rises from the bottom edge, and below it the colours swap. Light is
// obsidian on bone; dark the other way. With `clear` the bone falls away above
// the line too and only the label is left (bone, for buttons over pictures).
// Its button is the group, clips it (rounded-full, overflow-hidden) and is
// positioned; `className` sizes the face.
export function PillFace({
  label,
  tone = "light",
  clear = false,
  className,
}: {
  label: string;
  tone?: Tone;
  clear?: boolean;
  className: string;
}) {
  return (
    <>
      <span
        className={`block ${className} ${FACE[tone]} ${clear ? `${LINE} [clip-path:inset(0_0_0_0)] group-hover:[clip-path:inset(0_0_100%_0)] group-focus-visible:[clip-path:inset(0_0_100%_0)]` : ""}`}
      >
        {label}
      </span>
      <span
        aria-hidden
        className={`absolute flex items-center justify-center ${clear ? "-inset-px text-bone" : RISE[tone]} ${LINE} [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]`}
      >
        {label}
      </span>
    </>
  );
}

// The site's rounded button over pictures: obsidian label on bone, with the
// shared pill hover (PillFace); "fill" turns it obsidian, "clear" leaves the
// label alone.
export default function PillButton({ label, onClick, href, hover = "fill", className, attrs }: PillButtonProps) {
  const style = `pill-button group inline-block overflow-hidden rounded-full font-satoshi font-medium whitespace-nowrap text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone ${className ?? ""}`;
  // In em: the padding follows the fluid label size (styles/ui/pill-button.css).
  const face = <PillFace label={label} clear={hover === "clear"} className="px-[1.5em] py-[0.75em]" />;

  return href ? (
    <TransitionLink href={href} className={style} {...attrs}>
      {face}
    </TransitionLink>
  ) : (
    <button type="button" onClick={onClick} className={style} {...attrs}>
      {face}
    </button>
  );
}
