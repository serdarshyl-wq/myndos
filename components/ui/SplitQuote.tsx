import RiseRow from "@/components/ui/RiseRow";
import { SPLIT, SPLIT_QUOTE } from "@/lib/villaSplit";

// Wide screens, a villa open: a line under the shrunk site plan, in the room
// it leaves below it (the plan shrinks about its own middle-left, then moves
// to the screen's middle with this). Its rows rise as the panel slides in
// (lib/villaSplitMotion).
export default function SplitQuote() {
  return (
    <p
      className="pointer-events-none absolute left-8 hidden font-zodiak text-[2.5vw] leading-[1.2] text-obsidian lg:block"
      style={{ top: `calc(${((1 + SPLIT.planScale) / 2) * 100}% + 2rem)` }}
    >
      {SPLIT_QUOTE.map((line) => (
        <RiseRow key={line} name="split">
          {line}
        </RiseRow>
      ))}
    </p>
  );
}
