import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionValueEvent, type MotionValue } from "motion/react";
import {
  HERO_ENTER_AT,
  HERO_MEDIA,
  HERO_TITLE_SHADOW,
  HERO_TITLE_SHADOW_NONE,
  INTRO_OUTRO_DELAY,
  INTRO_OUTRO_DURATION,
} from "@/lib/constants";
import type { HeroEnter } from "@/hooks/useHeroEnter";
import { finishIntro } from "@/lib/intro";
import { unlockScroll } from "@/lib/scroll";

type Refs = {
  backdrop: RefObject<HTMLElement | null>; // bone layer with line + counter
  logoClip: RefObject<HTMLElement | null>; // masks the wave at the line
  logo: RefObject<HTMLElement | null>; // the large intro logo
  target: RefObject<HTMLElement | null>; // the hero logo it lands on
  media: RefObject<HTMLElement | null>; // full-screen frame around the photo
  mediaZoom: RefObject<HTMLElement | null>; // the photo's box inside it
};

// At 100 the backdrop wipes away bottom to top while the logo shrinks into the
// hero logo's place and the photo grows from a centre rectangle to full screen;
// then the real hero logo takes over (finishIntro).
export function useIntroOutro(
  progress: MotionValue<number>,
  refs: Refs,
  enter: HeroEnter, // the hero's own entrance, started during the outro
) {
  const started = useRef(false);
  const { contextSafe } = useGSAP();

  const play = contextSafe(() => {
    const { backdrop, logoClip, logo, target, media, mediaZoom } = refs;
    if (!backdrop.current || !logo.current || !target.current) return;
    if (!media.current || !mediaZoom.current) return;
    // Transform-only (no font-size tween): measured once, no layout per frame.
    const from = logo.current.getBoundingClientRect();
    const to = target.current.getBoundingClientRect();
    // Zoom around the screen centre, not the centre of the taller photo box.
    const box = mediaZoom.current.getBoundingClientRect();
    const originY = ((innerHeight / 2 - box.top) / box.height) * 100;
    const { at, duration, ease, inset, radius, zoom } = HERO_MEDIA;
    // Scrolling stays locked until both parts of the hero entrance are done.
    let links: gsap.core.Timeline | undefined;
    // The hero logo is drawn from the first frame, unseen under the intro (so
    // the page's largest text is painted at once); hidden while the backdrop
    // wipes away, it takes over when the intro logo lands on it.
    gsap.set(target.current, { visibility: "hidden" });

    gsap
      .timeline({
        delay: INTRO_OUTRO_DELAY,
        defaults: { duration: INTRO_OUTRO_DURATION, ease: "power3.inOut" },
        onComplete: () => {
          gsap.set(target.current, { clearProps: "visibility" });
          finishIntro();
        },
      })
      .set(logoClip.current, { clipPath: "none" })
      .to(backdrop.current, { clipPath: "inset(0% 0% 100% 0%)" }, 0)
      .to(
        logo.current,
        {
          x: to.left - from.left,
          y: to.top - from.top,
          scale: to.height / from.height,
          transformOrigin: "0 0",
        },
        0,
      )
      // The hero title carries a soft shadow; fade it in so the hand-over is seamless.
      .fromTo(
        logo.current,
        { textShadow: HERO_TITLE_SHADOW_NONE },
        { textShadow: HERO_TITLE_SHADOW },
        0,
      )
      .fromTo(
        media.current,
        { clipPath: `inset(${inset}% ${inset}% ${inset}% ${inset}% round ${radius}px)` },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration, ease },
        at,
      )
      .fromTo(
        mediaZoom.current,
        { scale: zoom, transformOrigin: `50% ${originY}%` },
        { scale: 1, duration, ease },
        at,
      )
      .call(() => (links = enter.links()), undefined, INTRO_OUTRO_DURATION * HERO_ENTER_AT)
      // The light text lines would vanish on the bone ground: wait for the photo.
      .call(
        () => void Promise.all([links, enter.lines()]).then(unlockScroll),
        undefined,
        at + duration,
      )
      // A clip-path left on the frame keeps it on a slower paint path.
      .set(media.current, { clearProps: "clipPath" });
  });

  useMotionValueEvent(progress, "change", (value) => {
    if (value < 100 || started.current) return;
    started.current = true;
    play();
  });
}
