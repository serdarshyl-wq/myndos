"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LazyMotion, domAnimation, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Chars from "@/components/ui/Chars";
import HeroLinks from "@/components/ui/HeroLinks";
import IntroCounter from "@/components/ui/IntroCounter";
import ScrollCue from "@/components/ui/ScrollCue";
import { useHeroEnter } from "@/hooks/useHeroEnter";
import { useIntroOutro } from "@/hooks/useIntroOutro";
import { useIntroProgress } from "@/hooks/useIntroProgress";
import {
  HERO_TITLE_SHADOW,
  LOGO_INK_SHIFT,
  LOGO_INK_WIDTH,
  LOGO_SIDE_GAP,
  LOGO_TEXT,
  WAVE_EASE,
  WAVE_INTRO,
} from "@/lib/constants";
import { fontsReady, imageReady, introSkipped } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

const HERO_LINES = [
  "Twenty-four stone villas on the hillside above Gümüşlük.",
  "Every terrace faces west, to the islands and the evening sun.",
];

// The logo's ink spans the viewport minus LOGO_SIDE_GAP on each side.
const logoSize = `calc((100vw - ${2 * LOGO_SIDE_GAP}rem) / ${LOGO_INK_WIDTH})`;

export default function IntroHero() {
  const hero = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const mediaZoom = useRef<HTMLDivElement>(null);
  const heroImage = useRef<HTMLImageElement>(null);
  const heroLogo = useRef<HTMLParagraphElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const logoClip = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLParagraphElement>(null);

  // The counter cannot reach 100 before the hero's own files are in.
  const ready = useCallback(
    () => Promise.all([fontsReady(), imageReady(heroImage.current)]),
    [],
  );
  const progress = useIntroProgress(ready);
  const lineScale = useTransform(progress, [0, 100], [0, 1]);
  const enterHero = useHeroEnter(hero);
  useIntroOutro(
    progress,
    { backdrop, logoClip, logo, target: heroLogo, media, mediaZoom },
    enterHero,
  );

  useGSAP(
    () => {
      if (introSkipped()) return;
      // Wait for Satoshi, or the wave would run on the fallback font.
      fontsReady().then(() => {
        gsap.fromTo(
          '[data-char="logo"]',
          { y: 0, yPercent: 110 },
          { yPercent: 0, ease: WAVE_EASE, ...WAVE_INTRO },
        );
      });
    },
    { scope: logoClip },
  );

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Sticky: the hero holds still while About rises over it from below.
          Reduced motion: no pin, it scrolls away like any section. */}
      <section
        ref={hero}
        className="relative top-0 h-svh overflow-hidden bg-bone motion-safe:sticky"
      >
        {/* The intro outro grows this frame from a rounded centre rectangle. */}
        <div ref={media} className="absolute inset-0 overflow-hidden">
          {/* Taller than the screen and pinned to the top: the bottom of the photo
              is cut off, the house sits lower and the title + links sit on sky.
              h-[110%] = how much is cut; larger cuts more. */}
          <div ref={mediaZoom} className="absolute inset-x-0 top-0 h-[110%]">
            <Image
              ref={heroImage}
              src="/images/hero.webp"
              alt="Stone villa with an infinity pool on an olive-covered hillside above the sea at sunset"
              fill
              preload
              fetchPriority="high"
              unoptimized
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
          {/* Darkening layer over the photo: opacity-40 = 40 % */}
          <div aria-hidden className="absolute inset-0 bg-obsidian opacity-0" />
        </div>
        <div className="absolute top-33 left-8 z-10 flex flex-col gap-10 text-obsidian">
          <p
            ref={heroLogo}
            data-hero-logo
            className="font-satoshi text-[10rem] leading-none font-medium"
            style={{ textShadow: HERO_TITLE_SHADOW }}
          >
            {LOGO_TEXT}
          </p>
          <HeroLinks />
        </div>

        <p className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center font-satoshi text-lg leading-snug font-medium text-bone">
          {HERO_LINES.map((line) => (
            // Each line rises out of its own clipped row.
            <span key={line} className="block overflow-hidden whitespace-nowrap">
              <span
                data-enter="hero-line"
                className="block"
                style={{ transform: "translateY(100%)" }}
              >
                {line}
              </span>
            </span>
          ))}
        </p>

        <div className="absolute right-8 bottom-8 z-10 text-obsidian">
          <ScrollCue />
        </div>
      </section>

      <div data-intro-root className="fixed inset-0 z-50 text-obsidian">
        <div
          ref={backdrop}
          className="absolute inset-0 bg-bone"
          style={{ clipPath: "inset(0% 0% 0% 0%)" }}
        >
          <m.div
            aria-hidden
            className="absolute inset-x-0 top-1/2 h-0.5 origin-left bg-obsidian"
            style={{ scaleX: lineScale }}
          />
          <IntroCounter progress={progress} />
        </div>

        <div
          ref={logoClip}
          aria-hidden
          className="absolute inset-x-0 bottom-1/2 flex justify-center [clip-path:inset(-100%_0_0_0)]"
        >
          <p
            ref={logo}
            className="relative font-satoshi leading-none font-medium"
            style={{ fontSize: logoSize, left: `${LOGO_INK_SHIFT}em` }}
          >
            <Chars text={LOGO_TEXT} name="logo" below />
          </p>
        </div>
      </div>
    </LazyMotion>
  );
}
