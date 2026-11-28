import { useEffect } from "react";
import {
  animate,
  useMotionValue,
  type AnimationPlaybackControls,
} from "motion/react";
import { INTRO_HOLD_AT, INTRO_MIN_DURATION } from "@/lib/constants";
import { introSkipped } from "@/lib/intro";

// 0–100 over INTRO_MIN_DURATION; holds at INTRO_HOLD_AT until `ready` resolves,
// so a slow connection lengthens the intro instead of finishing on empty.
// It starts on the page's first drawn frame: a page loaded out of sight (a
// background tab, or Chrome loading it ahead while the address is typed) draws
// no frames, and without this the time spent there would count, so the intro
// would jump to its end the moment the page is shown.
export function useIntroProgress(ready: () => Promise<unknown>) {
  const progress = useMotionValue(0);

  useEffect(() => {
    if (introSkipped()) return;
    // Motion can call onUpdate before animate() returns, so the controls are
    // read through this object instead of a const that may not exist yet.
    const state: { loaded: boolean; controls?: AnimationPlaybackControls } = {
      loaded: false,
    };
    const start = () => {
      state.controls = animate(progress, 100, {
        duration: INTRO_MIN_DURATION,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (value) => {
          if (!state.loaded && value >= INTRO_HOLD_AT) state.controls?.pause();
        },
      });
    };
    const firstFrame = requestAnimationFrame(start);

    ready().then(() => {
      state.loaded = true;
      state.controls?.play();
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      state.controls?.stop();
    };
  }, [progress, ready]);

  return progress;
}
