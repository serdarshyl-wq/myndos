import Image from "next/image";
import AboutReveal from "@/components/ui/AboutReveal";
import Clouds from "@/components/ui/Clouds";
import Slider from "@/components/ui/Slider";
import {
  ABOUT_CARDS,
  ABOUT_HEADING,
  ABOUT_HEIGHT,
  ABOUT_SLIDER,
  ABOUT_SLIDES,
  CARD_ROTATE,
  vwBox,
} from "@/lib/about";
import { SLIDER_INTERVAL } from "@/lib/constants";

// Section 2, part 1. Starts below the hero (nothing of it shows on first
// paint) and rises over the sticky hero on scroll, its band of fog first and
// the content after it, so fog and section are one surface and the photos are
// never covered.
export default function About() {
  const { lines, box, size } = ABOUT_HEADING;

  return (
    <section aria-labelledby="about-heading" className="relative z-30">
      <Clouds />
      <AboutReveal
        // -mt-0.5 tucks the content 2 px under the fog: at sub-pixel scroll
        // positions a gap would otherwise show the hero as a thin line.
        className="relative -mt-0.5 overflow-x-clip bg-bone text-obsidian"
        style={{ height: `${ABOUT_HEIGHT}vw` }}
      >
        <h2
          id="about-heading"
          data-reveal="heading"
          className="absolute text-center font-zodiak leading-[1.2] font-normal"
          style={{
            left: `${box.left}vw`,
            top: `${box.top}vw`,
            width: `${box.width}vw`,
            fontSize: `${size}vw`,
          }}
        >
          {lines.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h2>

        {ABOUT_CARDS.map((card) => (
          // Outer box: position and tilt only, never animated. The entrance
          // scales the inner box from its bottom edge; on the tilted box itself
          // that would move the pivot of the tilt and make the card jump.
          <div
            key={card.src}
            className="absolute"
            style={{ ...vwBox(card.box), transform: `rotate(${card.flip ? -CARD_ROTATE : CARD_ROTATE}deg)` }}
          >
            <div data-reveal="card" className="absolute inset-0 overflow-hidden rounded-2xl">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                unoptimized
                sizes={`${card.box.width}vw`}
                className="object-cover"
              />
            </div>
          </div>
        ))}

        <Slider
          slides={ABOUT_SLIDES}
          interval={SLIDER_INTERVAL}
          sizes={`${ABOUT_SLIDER.width}vw`}
          label="Villa exteriors"
          className="absolute rounded-2xl"
          style={vwBox(ABOUT_SLIDER)}
          reveal="slider"
        />
      </AboutReveal>
    </section>
  );
}
