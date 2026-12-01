import type { CSSProperties } from "react";
import QueuedImage from "@/components/ui/QueuedImage";
import AboutStage from "@/components/ui/AboutStage";
import AboutText from "@/components/ui/AboutText";
import Clouds from "@/components/ui/Clouds";
import FogRise from "@/components/ui/FogRise";
import Slider from "@/components/ui/Slider";
import { ABOUT_CARDS, ABOUT_HEADING, ABOUT_SLIDES, CARD_ROTATE } from "@/lib/about";
import { SLIDER_INTERVAL } from "@/lib/constants";
import { fogPullLead } from "@/lib/fog";

// Section 2. Starts below the hero (nothing of it shows on first paint) and
// rises over the sticky hero on scroll, its band of fog first: most of the way
// in one smooth move from the first scroll, then with the scroll (FogRise; the
// section is pulled up so the rise starts at once). Its stage then pins: part 1
// (cards round a slider) turns into part 2 (the sentence), with the slider
// carried across. Part 1's layout: styles/sections/about.css.
export default function About() {
  return (
    <section
      aria-labelledby="about-heading"
      className="pointer-events-none relative z-30 motion-safe:mt-(--about-pull)"
      style={{ "--about-pull": fogPullLead() } as CSSProperties}
    >
      <FogRise>
        <Clouds early />
        <AboutStage
          // -mt-0.5 tucks the stage 2 px under the fog: at sub-pixel scroll
          // positions a gap would otherwise show the hero as a thin line.
          className="relative -mt-0.5 overflow-x-clip bg-bone text-obsidian"
        >
          {/* Part 1. At least a full screen tall, as the pinned stage. */}
          <div className="about-part1 relative">
            <h2
              id="about-heading"
              data-reveal="heading"
              data-story="heading"
              className="about-box about-heading absolute text-center font-zodiak leading-[1.2] font-normal"
            >
              {ABOUT_HEADING.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h2>

            {ABOUT_CARDS.map((card) => (
              // Outer box: position and tilt, and the part 2 exit to the side.
              // The entrance scales the inner box from its bottom edge; on the
              // tilted box itself that would move the pivot of the tilt.
              <div
                key={card.src}
                data-story={`card-${card.side}`}
                className={`about-box about-card about-card-${card.place} absolute`}
                style={{ transform: `rotate(${card.flip ? -CARD_ROTATE : CARD_ROTATE}deg)` }}
              >
                <div data-reveal="card" className="absolute inset-0 overflow-hidden rounded-2xl">
                  <QueuedImage src={card.src} alt={card.alt} sizes={card.sizes} className="object-cover" early />
                </div>
              </div>
            ))}

            <Slider
              slides={ABOUT_SLIDES}
              interval={SLIDER_INTERVAL}
              sizes="90vw"
              label="Villa exteriors"
              className="about-box about-slider absolute z-20 rounded-2xl"
              attrs={{ "data-reveal": "slider", "data-story": "slider" }}
            />
          </div>

          <AboutText />
        </AboutStage>
      </FogRise>
    </section>
  );
}
