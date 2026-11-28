// Each dot moves this far towards the middle of the square on hover / focus:
// of the 0.5rem gap between two dots, 0.2rem is left, so they never meet.
const TOWARD = [
  "group-hover:translate-x-[0.15rem] group-hover:translate-y-[0.15rem] group-focus-visible:translate-x-[0.15rem] group-focus-visible:translate-y-[0.15rem]",
  "group-hover:-translate-x-[0.15rem] group-hover:translate-y-[0.15rem] group-focus-visible:-translate-x-[0.15rem] group-focus-visible:translate-y-[0.15rem]",
  "group-hover:translate-x-[0.15rem] group-hover:-translate-y-[0.15rem] group-focus-visible:translate-x-[0.15rem] group-focus-visible:-translate-y-[0.15rem]",
  "group-hover:-translate-x-[0.15rem] group-hover:-translate-y-[0.15rem] group-focus-visible:-translate-x-[0.15rem] group-focus-visible:-translate-y-[0.15rem]",
];
const EASE = "duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";

// The header's menu button: four dots in a square. Hover / focus: the dots
// draw in towards the middle and "Menu" rises out of its own row at their
// right; the dots stay centred, the word hangs beside them.
export default function MenuButton() {
  return (
    // TODO: the menu panel this opens.
    <button
      type="button"
      aria-label="Menu"
      className="group relative flex size-8 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone"
    >
      <span aria-hidden className="grid grid-cols-2 gap-[0.5rem]">
        {TOWARD.map((toward) => (
          <span key={toward} className={`size-[0.3rem] rounded-full bg-current transition-transform ${EASE} ${toward}`} />
        ))}
      </span>
      <span aria-hidden className="absolute left-full ml-2 overflow-hidden">
        <span
          className={`block translate-y-full font-satoshi text-sm leading-none font-medium tracking-[0.2em] uppercase transition-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 ${EASE}`}
        >
          Menu
        </span>
      </span>
    </button>
  );
}
