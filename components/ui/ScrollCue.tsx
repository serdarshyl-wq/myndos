// "Scroll" with a short line whose bright segment runs down on a loop.
// motion-safe: the line stays still with reduced motion.
export default function ScrollCue() {
  return (
    <div
      aria-hidden
      className="flex flex-col items-center gap-3 font-satoshi text-sm leading-none font-medium uppercase tracking-[0.3em]"
    >
      <span className="pl-[0.3em]">Scroll</span>
      <span className="relative h-10 w-px overflow-hidden bg-bone/30">
        <span className="absolute inset-0 bg-bone motion-safe:animate-scroll-cue" />
      </span>
    </div>
  );
}
