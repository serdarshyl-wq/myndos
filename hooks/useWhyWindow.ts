import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { rowMotion } from "@/lib/rows";
import { WHY_CAPTION, WHY_DETAIL, WHY_WINDOW } from "@/lib/why";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section 5 part 2, scrubbed by scroll while the stage is pinned: the square
// window on the photograph opens to the full screen, rests, then closes in to
// the card (only --why-open and --why-card are tweened; globals.css turns them
// into the window's clip), while the small next card comes up from below.
// The caption's rows rise once the window is fully open and leave upwards as
// it closes in; the details' rows rise as the small card starts to come up.
// Those play in time, not with the scroll (lib/rows), and run backwards on the
// way back.
// Reduced motion: none of it; the card and the details stand (globals.css).
export function useWhyWindow(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const [mini] = q('[data-why="mini"]');
      const { grow, ease, hold, shrink, shrinkEase } = WHY_WINDOW;
      const caption = rowMotion(q('[data-row="caption"]'), WHY_CAPTION);
      const details = rowMotion(q('[data-row="detail"]'), WHY_CAPTION);
      const closeIn = grow + hold;
      const end = closeIn + shrink;
      const miniMove = shrink * WHY_DETAIL.miniShare;

      const pinned = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${end * 100}%`,
        pin: true,
      });
      const spacer = pinned.pin?.parentElement ?? root;
      const at = (screens: number) => () => `top+=${screens * innerHeight} top`;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: spacer,
            start: "top top",
            end: `+=${end * 100}%`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(q('[data-why="window"]'), { "--why-open": 0 }, { "--why-open": 1, ease, duration: grow }, 0)
        .fromTo(
          q('[data-why="window"]'),
          { "--why-card": 0 },
          { "--why-card": 1, ease: shrinkEase, duration: shrink },
          closeIn,
        )
        // From just below the screen to its place.
        .fromTo(
          mini,
          { y: () => root.clientHeight - mini.offsetTop },
          { y: 0, ease: shrinkEase, duration: miniMove },
          end - miniMove,
        );

      // The caption: while the window is fully open.
      ScrollTrigger.create({
        trigger: spacer,
        start: at(grow),
        end: at(closeIn),
        onEnter: caption.in,
        onLeave: caption.out,
        onEnterBack: caption.inBack,
        onLeaveBack: caption.outBack,
      });

      // The details: with the small card coming up, and they stay.
      ScrollTrigger.create({
        trigger: spacer,
        start: at(end - miniMove),
        end: "max",
        onEnter: details.in,
        onLeaveBack: details.outBack,
      });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
