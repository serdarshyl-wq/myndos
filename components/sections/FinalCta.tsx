import type { CSSProperties } from "react";
import QueuedImage from "@/components/ui/QueuedImage";
import CtaStage from "@/components/ui/CtaStage";
import WaveLink from "@/components/ui/WaveLink";
import { CONTACT_HREF, HERO_TITLE_SHADOW } from "@/lib/constants";
import { CTA } from "@/lib/cta";

// The hero's links, larger and with wider capitals.
const LINK_CLASS =
  "cta-link font-satoshi leading-none font-semibold tracking-[0.2em] text-bone uppercase [filter:drop-shadow(0_1px_6px_rgb(42_39_37/0.55))] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-bone";

// Final CTA. The photograph fills the screen but shows only through a window
// in the middle; as the section arrives the window opens to the full screen by
// itself (CtaStage). The title, the text and the link sit in the photograph's
// bottom corners (on an upright phone over its sea and horizon), so they come
// into view as the window opens. Layout and sizes: styles/sections/cta.css.
// Reduced motion: the window stands open.
export default function FinalCta() {
  const { image, title, text, link, scale, radius, shade } = CTA;

  return (
    <section aria-labelledby="cta-heading" data-own-cta className="relative">
      <CtaStage className="relative h-svh overflow-hidden bg-bone">
        {/* The window: a full-screen box scaled down, with the media inside
            scaled back up by the inverse (globals.css), so the window opens by
            transform alone. */}
        <div
          data-cta="frame"
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{ "--cta-scale": scale, "--cta-radius": `${radius}px` } as CSSProperties}
        >
          <div data-cta="media" className="absolute inset-0 will-change-transform">
            {/* Cover: on a portrait screen it is as wide as 179 % of the
                screen's height (2752 x 1536), so a phone takes the original. */}
            <QueuedImage
              src={image.src}
              alt={image.alt}
              sizes="max(100vw, 179vh)"
              className="object-cover"
              phoneCut="screen"
            />
            {/* Darkens the bottom right corner a little, so the small text
                reads over whatever lies there in the photograph. */}
            <div
              aria-hidden
              className="cta-shade absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 60% 70% at 100% 100%, rgb(42 39 37 / ${shade}), transparent)`,
              }}
            />
            {/* Bottom-aligned grid: the title's box is trimmed to its baseline
                (text-box), so the column's bottom edge sits on the baseline of
                its last line at any size. Narrow screens: one column. */}
            <div className="cta-copy absolute grid items-end md:grid-cols-[1fr_auto]">
              <h2
                id="cta-heading"
                className="cta-title font-satoshi leading-[0.9] font-medium tracking-[-0.04em] text-bone [text-box:trim-end_cap_alphabetic]"
                style={{ textShadow: HERO_TITLE_SHADOW }}
              >
                {/* Each line is clipped at its row, with room above and below for
                    the glyphs, and starts hidden two rows down (useCtaOpen). No
                    padding on the rows, so the baseline trim still reaches the
                    last line. */}
                {title.map((line) => (
                  <span key={line} className="block [clip-path:inset(-0.5em_-0.1em_-0.3em)]">
                    <span data-cta="line" className="block motion-safe:[transform:translateY(200%)]">
                      {line}
                    </span>
                  </span>
                ))}
              </h2>
              {/* Upright phone: the text and the link rise after the title's
                  lines, each out from under its own row (cta.css). */}
              <div className="cta-col max-w-md md:w-(--cta-col) md:max-w-none">
                <div className="cta-row">
                  <p data-cta="rise" className="cta-rise cta-text font-satoshi leading-[1.6] font-medium text-bone">
                    {text}
                  </p>
                </div>
                <div className="cta-row cta-row-link">
                  <div data-cta="rise" className="cta-rise">
                    <WaveLink href={CONTACT_HREF} label={link} className={LINK_CLASS} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CtaStage>
    </section>
  );
}
