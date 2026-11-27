import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionValueEvent, type MotionValue } from "motion/react";
import {
  COLOR_BONE,
  COLOR_OBSIDIAN,
  HERO_TITLE_SHADOW,
  HERO_TITLE_SHADOW_NONE,
  INTRO_OUTRO_DELAY,
  INTRO_OUTRO_DURATION,
} from "@/lib/constants";
import { finishIntro } from "@/lib/intro";

type Refs = {
  backdrop: RefObject<HTMLElement | null>; // bone layer with line + counter
  logoClip: RefObject<HTMLElement | null>; // masks the wave at the line
  logo: RefObject<HTMLElement | null>; // the large intro logo
  target: RefObject<HTMLElement | null>; // the hero logo it lands on
};

// At 100 the backdrop wipes away bottom to top while the logo shrinks into the
// hero logo's place and turns bone; then the real hero logo takes over (finishIntro).
export function useIntroOutro(progress: MotionValue<number>, refs: Refs) {
  const started = useRef(false);
  const { contextSafe } = useGSAP();

  const play = contextSafe(() => {
    const { backdrop, logoClip, logo, target } = refs;
    if (!backdrop.current || !logo.current || !target.current) return;
    // Transform-only (no font-size tween): measured once, no layout per frame.
    const from = logo.current.getBoundingClientRect();
    const to = target.current.getBoundingClientRect();

    gsap
      .timeline({
        delay: INTRO_OUTRO_DELAY,
        defaults: { duration: INTRO_OUTRO_DURATION, ease: "power3.inOut" },
        onComplete: finishIntro,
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
      // Dark on the bone ground, light on the photo: it lands in the hero colour.
      .fromTo(
        logo.current,
        { color: COLOR_OBSIDIAN, textShadow: HERO_TITLE_SHADOW_NONE },
        { color: COLOR_BONE, textShadow: HERO_TITLE_SHADOW },
        0,
      );
  });

  useMotionValueEvent(progress, "change", (value) => {
    if (value < 100 || started.current) return;
    started.current = true;
    play();
  });
}
