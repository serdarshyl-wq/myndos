import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { rowMotion } from "@/lib/rows";
import { holdScroll, releaseScroll } from "@/lib/scroll";
import { menuOpen } from "@/lib/menu";
import { listenSteps } from "@/lib/stepInput";
import { WHY_CAPTION, WHY_ROWS, WHY_SLIDER, WHY_WINDOW } from "@/lib/why";
import { boxOf, layOut, placeOf } from "@/lib/whySlider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section 5 part 2. While the stage is pinned, the scroll opens the square
// window on the first photograph to the full screen (only --why-open is
// tweened; globals.css turns it into the window's clip). There the stage holds
// the scroll and the slider takes over, one step per wheel move: the steps
// play in time, not with the scroll (lib/whySlider places the cards and the
// details, stacked on an upright phone); the first one waits until the
// caption has fully risen. Past the last slide, or
// back before the full screen, the scroll is let go again; and coming back
// into the stage from either side, it is held again.
// Reduced motion: none of it; WhyStack shows the slides one under the other.
export function useWhySlider(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const cards: HTMLElement[] = q('[data-why="card"]');
      const details: HTMLElement[] = q('[data-why="details"]');
      const [free] = q('[data-why="free"]');
      const { grow, ease, hold } = WHY_WINDOW;
      const { duration, ease: moveEase, incoming, textDelay, wheelGap, swipe } = WHY_SLIDER;
      const last = cards.length;
      // Step 0: the caption over the full screen; step n: slide n - 1's details.
      const texts = [
        rowMotion(q('[data-row="caption"]'), WHY_ROWS),
        ...cards.map((_, i) => rowMotion(q(`[data-row="detail-${i}"]`), WHY_ROWS)),
      ];
      let step = 0;
      let held = false;
      let busy = false;
      // The caption's latest rise: the slider waits for it before leaving the
      // full screen.
      let caption: gsap.core.Tween | undefined;

      // The stage as last measured, the details placed on it; the cards are
      // placed (and moved) on it too.
      let measured = layOut(root, free, details);
      const place = () => cards.forEach((card, i) => gsap.set(card, boxOf(placeOf(i, step), measured)));
      place();

      const pinned = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${(grow + hold) * 100}%`,
        pin: true,
      });
      const spacer = pinned.pin?.parentElement ?? root;
      // Screens as the pin measures them (100vh: on a phone, the screen with
      // the browser bar slid away), so the scroll is held with the window
      // fully open.
      const at = (screens: number) => `top top-=${screens * 100}%`;

      gsap.fromTo(
        cards[0],
        { "--why-open": 0 },
        {
          "--why-open": 1,
          ease,
          scrollTrigger: { trigger: spacer, start: "top top", end: `+=${grow * 100}%`, scrub: true },
        },
      );

      const holdAt = (y: number) => {
        if (held) return;
        held = true;
        holdScroll(y);
      };
      const letGo = () => {
        held = false;
        releaseScroll();
      };

      // The stretch of the pin where the scroll is held: entering it from
      // above starts at the full screen, from below at the last slide.
      ScrollTrigger.create({
        trigger: spacer,
        start: at(grow),
        end: at(grow + hold),
        onEnter: (self) => {
          if (step === 0) holdAt(self.start + 1);
        },
        onEnterBack: (self) => {
          if (step === last) holdAt(self.end - 1);
        },
        onLeave: (self) => {
          if (step < last) holdAt(self.end - 1);
        },
        onLeaveBack: (self) => {
          if (step > 0) holdAt(self.start + 1);
        },
      });

      // The caption rises as the window nears the full screen, and sinks
      // again when the scroll takes the window back from there.
      ScrollTrigger.create({
        trigger: spacer,
        start: at(grow - WHY_CAPTION.lead),
        end: at(grow + hold),
        onEnter: () => {
          if (step === 0) caption = texts[0].in();
        },
        onLeaveBack: () => texts[0].outBack(),
      });

      // The first card's window clip (globals.css: [data-window]) does nothing
      // once the window is open, but kept on while the card shrinks, with its
      // rounded corners, it cost a phone a frame of ~80 ms: off while the
      // slider is away from the full screen, back once it has returned.
      const windowClip = (on: boolean) => cards[0].toggleAttribute("data-window", on);

      const move = (to: number) => {
        const from = step;
        const forward = to > from;
        step = to;
        busy = true;
        if (from === 0) windowClip(false);
        cards.forEach((card, i) => {
          const a = placeOf(i, from);
          const b = placeOf(i, to);
          if (a === b) return;
          // A card coming onto the screen follows the others.
          const late = a === "below" || a === "above" ? incoming : 0;
          // "auto": only the box is taken over; the first card keeps its scrubbed
          // window, which the way back up still needs.
          gsap.to(card, { ...boxOf(b, measured), duration, ease: moveEase, delay: late, overwrite: "auto" });
        });
        if (forward) {
          texts[from].out();
          texts[to].in(textDelay);
        } else {
          texts[from].outBack();
          const back = texts[to].inBack(textDelay);
          if (to === 0) caption = back;
        }
        gsap.delayedCall(duration + incoming, () => {
          busy = false;
          if (step === 0) windowClip(true);
        });
      };

      const stopListening = listenSteps(
        // Not while the menu covers the stage.
        () => held && !menuOpen(),
        (dir) => {
          if (busy) return;
          if (step === 0 && dir === 1 && caption && caption.progress() < 1) return;
          const to = step + dir;
          if (to < 0 || to > last) letGo();
          else move(to);
        },
        { wheelGap, swipe },
      );

      // A new screen size (a phone turned: another layout) moves every card
      // and the details to their places at once.
      const replace = () => {
        if (busy) return;
        measured = layOut(root, free, details);
        place();
      };
      ScrollTrigger.addEventListener("refresh", replace);

      return () => {
        stopListening();
        ScrollTrigger.removeEventListener("refresh", replace);
        if (held) releaseScroll();
        windowClip(true);
      };
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
