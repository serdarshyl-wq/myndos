import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { STORY_TRIGGER_ID } from "@/hooks/useAboutStory";
import { ABOUT_REVEAL, LAYOUTS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Plays About's entrance every time its content comes into view, from above or
// below:
//   [data-reveal="heading"] grows from small to its size,
//   [data-reveal="card"]    fades in, rising and growing from its bottom edge,
//   [data-reveal="slider"]  fades in.
// It rewinds to the hidden start only once the content is fully off screen, so
// nothing vanishes while still visible.
// The hidden start is set here, not in CSS: the content sits more than a
// screen below the hero on load, so it is never seen before this runs, and
// without JS or with reduced motion everything simply shows in place.
export function useAboutReveal(
  root: RefObject<HTMLElement | null>,
  reduced: boolean,
) {
  useLateGSAP(
    () => {
      const stage = root.current;
      if (reduced || !stage) return;
      const { start, startMobile, end, rewindAt, rewindAtMobile, heading, cards, slider } = ABOUT_REVEAL;
      // Built after the story's own matchMedia (useAboutStory runs first), and
      // again with it when the screen crosses md: the pin-spacer is new then.
      // Its selectors are read inside the stage.
      gsap.matchMedia(stage).add(LAYOUTS, ({ conditions }) => {
        const mobile = conditions?.mobile;
        const reveal = gsap
          .timeline({ paused: true })
          .from('[data-reveal="heading"]', { scale: heading.scale, ...heading.tween }, 0)
          .from(
            '[data-reveal="card"]',
            {
              autoAlpha: 0,
              scale: cards.scale,
              yPercent: cards.yPercent,
              transformOrigin: "50% 100%",
              ...cards.tween,
            },
            cards.at,
          )
          .from('[data-reveal="slider"]', { autoAlpha: 0, ...slider.tween }, slider.at);

        // Plays on from where it is: once shown, crossing the start again (the
        // scroll stepping back and on) leaves it shown; only a rewind (below)
        // sends it back to the start.
        const replay = () => reveal.play();
        // Never rewind while the story is pinned: that would hide the slider
        // the story is carrying (and the stage is on screen anyway).
        const rewind = () => {
          if (ScrollTrigger.getById(STORY_TRIGGER_ID)?.isActive) return;
          reveal.pause(0);
        };
        // While pinned the stage sits in a pin-spacer as tall as stage + pin
        // distance; measuring on the stage itself would call it "gone" mid-pin.
        const parent = stage.parentElement;
        const trigger = parent?.classList.contains("pin-spacer") ? parent : stage;
        // Play: well inside the screen, scrolling down or back up.
        ScrollTrigger.create({
          trigger,
          start: mobile ? startMobile : start,
          end,
          onEnter: replay,
          onEnterBack: replay,
          // Loaded (or resized) with the content already in range and the
          // entrance never played: show it finished rather than leave it hidden.
          onRefresh: (self) => {
            if (self.isActive && reveal.progress() === 0) reveal.progress(1);
          },
        });
        // Rewind: only when the content has left the screen entirely.
        ScrollTrigger.create({
          trigger,
          start: mobile ? rewindAtMobile : rewindAt,
          end: "bottom top",
          onLeave: rewind,
          onLeaveBack: rewind,
        });
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );
}
