// "Scroll" with a short line whose bright segment runs down on a loop.
// motion-safe: the line stays still with reduced motion.
export default function ScrollCue() {
  return (
    <div
      aria-hidden
      className="scroll-cue flex flex-col items-center gap-3 font-satoshi text-sm leading-none font-semibold uppercase tracking-[0.3em]"
    >
      <span className="pl-[0.3em]">Scroll</span>
      {/* bg-current: the line follows the text colour set by the parent. */}
      <span className="scroll-cue-line relative h-10 w-0.5 overflow-hidden bg-current/30">
        <span className="absolute inset-0 bg-current motion-safe:animate-scroll-cue" />
      </span>
    </div>
  );
}
