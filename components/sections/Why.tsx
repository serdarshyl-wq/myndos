import type { CSSProperties } from "react";
import Clouds from "@/components/ui/Clouds";
import FogRise from "@/components/ui/FogRise";
import WhyHarbour from "@/components/ui/WhyHarbour";
import { WHY_LABEL, WHY_LINES } from "@/lib/constants";
import { FOG_PULL_FULL } from "@/lib/fog";
import { WHY } from "@/lib/why";

// Section 5, Why Myndos. It rises over Section 4, which stays pinned
// meanwhile (useSurroundings), its band of fog first: the section is pulled up
// by its fog band plus one screen, so that its text lands on the screen just
// as that pin ends. The fog comes up most of the way in one smooth move, then
// follows the scroll (FogRise). Part 2 follows in the normal scroll: a window
// on the harbour that pins, opens and closes in to a card (WhyHarbour).
// Reduced motion: no fog and no pin, so no overlap; the section simply follows.
export default function Why() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative z-40 motion-safe:mt-(--why-overlap)"
      style={{ "--why-overlap": FOG_PULL_FULL } as CSSProperties}
    >
      <FogRise>
        <Clouds />
        {/* -mt-0.5 tucks the bone 2 px under the fog, as in About. */}
        <div className="relative -mt-0.5 flex h-svh flex-col items-center justify-center bg-bone text-center text-obsidian">
          <p
            id="why-heading"
            className="mb-8 font-satoshi font-medium tracking-[0.3em] uppercase"
            style={{ fontSize: `${WHY.labelSize}rem` }}
          >
            {WHY_LABEL}
          </p>
          <h2
            className="font-zodiak leading-[1.05] font-normal"
            style={{ fontSize: `${WHY.sentenceSize}vw` }}
          >
            {WHY_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <WhyHarbour />
      </FogRise>
    </section>
  );
}
