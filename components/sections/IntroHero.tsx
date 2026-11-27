"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LazyMotion, domAnimation, useTransform } from "motion/react";
import * as m from "motion/react-m";
import IntroCounter from "@/components/ui/IntroCounter";
import { useIntroProgress } from "@/hooks/useIntroProgress";
import {
  LOGO_INK_SHIFT,
  LOGO_INK_WIDTH,
  LOGO_SIDE_GAP,
  LOGO_TEXT,
} from "@/lib/constants";
import { fontsReady, introSkipped } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

// The logo's ink spans the viewport minus LOGO_SIDE_GAP on each side.
const logoSize = `calc((100vw - ${2 * LOGO_SIDE_GAP}rem) / ${LOGO_INK_WIDTH})`;

export default function IntroHero() {
  const logo = useRef<HTMLDivElement>(null);
  const progress = useIntroProgress(fontsReady);
  const lineScale = useTransform(progress, [0, 100], [0, 1]);

  useGSAP(
    () => {
      if (introSkipped()) return;
      // Wait for Satoshi, or the wave would run on the fallback font.
      fontsReady().then(() => {
        gsap.fromTo(
          "[data-char]",
          { y: 0, yPercent: 110 },
          { yPercent: 0, duration: 1, ease: "back.out(1.6)", stagger: 0.07 },
        );
      });
    },
    { scope: logo },
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        data-intro-root
        className="fixed inset-0 z-50 bg-bone text-obsidian"
      >
        <div
          ref={logo}
          className="absolute inset-x-0 bottom-1/2 flex justify-center [clip-path:inset(-100%_0_0_0)]"
        >
          <p
            className="relative font-satoshi leading-none font-medium"
            style={{ fontSize: logoSize, left: `${LOGO_INK_SHIFT}em` }}
          >
            <span className="sr-only">Myndos</span>
            {[...LOGO_TEXT].map((char, i) => (
              <span
                key={i}
                data-char
                aria-hidden
                className="inline-block"
                style={{ transform: "translateY(110%)" }}
              >
                {char}
              </span>
            ))}
          </p>
        </div>

        <m.div
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-0.5 origin-left bg-obsidian"
          style={{ scaleX: lineScale }}
        />

        <IntroCounter progress={progress} />
      </section>
    </LazyMotion>
  );
}
