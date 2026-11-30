import type { MouseEvent } from "react";

// Sizes are in em of the button (1rem on desktop), so one font size scales
// the whole mark (styles/sections/header.css).
// Each dot moves this far towards the middle of the square on hover / focus:
// of the 0.5em gap between two dots, 0.2em is left, so they never meet.
const TOWARD = [
  "group-hover:translate-x-[0.15em] group-hover:translate-y-[0.15em] group-focus-visible:translate-x-[0.15em] group-focus-visible:translate-y-[0.15em]",
  "group-hover:-translate-x-[0.15em] group-hover:translate-y-[0.15em] group-focus-visible:-translate-x-[0.15em] group-focus-visible:translate-y-[0.15em]",
  "group-hover:translate-x-[0.15em] group-hover:-translate-y-[0.15em] group-focus-visible:translate-x-[0.15em] group-focus-visible:-translate-y-[0.15em]",
  "group-hover:-translate-x-[0.15em] group-hover:-translate-y-[0.15em] group-focus-visible:-translate-x-[0.15em] group-focus-visible:-translate-y-[0.15em]",
];
// Open: every dot runs into the middle and shrinks away (0.4em = half a dot
// plus half the gap) while the two bars of an X draw out from there.
const INTO = [
  "translate-x-[0.4em] translate-y-[0.4em]",
  "-translate-x-[0.4em] translate-y-[0.4em]",
  "translate-x-[0.4em] -translate-y-[0.4em]",
  "-translate-x-[0.4em] -translate-y-[0.4em]",
];
const EASE = "duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";

// The header's menu button: four dots in a square. Hover / focus: the dots
// draw in towards the middle and "Menu" rises out of its own row at their
// right; the dots stay centred, the word hangs beside them. With the menu
// open the dots become an X and the word reads "Close".
export default function MenuButton({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={onToggle}
      className="menu-button group relative flex size-[2em] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone"
    >
      <span aria-hidden className="grid grid-cols-2 gap-[0.5em]">
        {TOWARD.map((toward, i) => (
          <span
            key={toward}
            className={`size-[0.3em] rounded-full bg-current transition-[translate,scale] ${EASE} ${open ? `scale-0 ${INTO[i]}` : toward}`}
          />
        ))}
      </span>
      {[45, -45].map((angle) => (
        <span
          key={angle}
          aria-hidden
          className={`absolute h-[0.125em] w-[1.25em] bg-current transition-[scale] ${EASE} ${open ? "scale-x-100" : "scale-x-0"}`}
          style={{ rotate: `${angle}deg` }}
        />
      ))}
      <span aria-hidden className="menu-word absolute left-full ml-2 overflow-hidden">
        <span
          className={`block font-satoshi text-sm leading-none font-medium tracking-[0.2em] uppercase transition-transform ${EASE} ${open ? "translate-y-0" : "translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0"}`}
        >
          {open ? "Close" : "Menu"}
        </span>
      </span>
    </button>
  );
}
