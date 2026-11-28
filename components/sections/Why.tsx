import type { CSSProperties } from "react";
import Image from "next/image";
import Clouds from "@/components/ui/Clouds";
import FogRise from "@/components/ui/FogRise";
import WhyCaption from "@/components/ui/WhyCaption";
import WhyStage from "@/components/ui/WhyStage";
import { WHY_LABEL, WHY_LINES } from "@/lib/constants";
import { FOG_PULL_FULL } from "@/lib/fog";
import { WHY, WHY_HARBOUR, WHY_WINDOW } from "@/lib/why";

// Section 5, Why Myndos. It rises over Section 4, which stays pinned
// meanwhile (useSurroundings), its band of fog first: the section is pulled up
// by its fog band plus one screen, so that its text lands on the screen just
// as that pin ends. The fog comes up most of the way in one smooth move, then
// follows the scroll (FogRise). Part 2 follows in the normal scroll: a square
// window on a photograph that pins and opens to the full screen (WhyStage).
// Reduced motion: no fog and no pin, so no overlap; the section simply follows.
export default function Why() {
  const { side, radius } = WHY_WINDOW;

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

        {/* Part 2: a square window on the harbour opens to the full screen. */}
        <WhyStage className="relative h-svh overflow-hidden bg-bone">
          <div
            data-why="window"
            className="absolute inset-0"
            style={{ "--why-side": side, "--why-radius": `${radius}px` } as CSSProperties}
          >
            <Image
              src={WHY_HARBOUR.src}
              alt={WHY_HARBOUR.alt}
              fill
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <WhyCaption />
        </WhyStage>
      </FogRise>
    </section>
  );
}
