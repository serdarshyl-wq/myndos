import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { STORY, STORY_TEXT } from "@/lib/about";
import { LAYOUTS, WAVE_EASE } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Lets the part 1 entrance see whether the story is running (useAboutReveal).
export const STORY_TRIGGER_ID = "about-story";

// About part 1 -> part 2, scrubbed by scroll while the stage is pinned:
//   cards leave to their side and fade, the heading fades in place,
//   the slider grows to 90 % of the screen, then drops fast into the thumbnail
//   slot at the start of the sentence (it keeps changing photos throughout);
//   on mobile it does not grow: once the cards have left it drops straight
//   from its place into the slot, over a pin 35 % shorter (lib/about.ts),
//   the sentence opens line by line in the intro logo's wave, starting while
//   the slider is still ~30 % of the screen, the rule fills as the text opens,
//   and the note rises out of its row once the sentence is complete.
// Reduced motion: none of it; about.css lays part 2 out below part 1.
export function useAboutStory(
  stage: RefObject<HTMLElement | null>,
  reduced: boolean,
) {
  useLateGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const [slider] = q('[data-story="slider"]');
      const [slot] = q('[data-story="slot"]');
      if (!slider || !slot) return;

      const vw = () => innerWidth / 100;
      const vh = () => innerHeight / 100;
      // A box relative to the stage; both move together, so this holds pinned
      // or not. Read again on every refresh (resize), once: GSAP asks for its
      // four sides one after the other in the same task.
      const boxOf = (el: Element) => {
        const s = el.getBoundingClientRect();
        const r = root.getBoundingClientRect();
        return { left: s.left - r.left, top: s.top - r.top, width: s.width, height: s.height };
      };
      const once = (read: () => ReturnType<typeof boxOf>) => {
        let box: ReturnType<typeof boxOf> | undefined;
        return () => {
          if (!box) {
            box = read();
            queueMicrotask(() => (box = undefined));
          }
          return box;
        };
      };
      // The slider's place in part 1 as styles/sections/about.css sets it,
      // read with the story's own inline box set aside.
      const home = once(() => {
        const { style } = slider as HTMLElement;
        const story = style.cssText;
        style.left = style.top = style.width = style.height = "";
        const box = boxOf(slider);
        style.cssText = story;
        return box;
      });
      const slotBox = once(() => boxOf(slot));
      const { big, out, grow, shrink, line, note, hold } = STORY;
      const { lines } = STORY_TEXT;
      const longest = Math.max(...lines.map((l) => l.length));
      const fromHome = () => ({
        left: () => home().left,
        top: () => home().top,
        width: () => home().width,
        height: () => home().height,
      });
      const toSlot = () => ({
        left: () => slotBox().left,
        top: () => slotBox().top,
        width: () => slotBox().width,
        height: () => slotBox().height,
        borderRadius: 8,
        ease: shrink.ease,
        duration: shrink.duration,
      });

      // Built for the layout on screen, and again when the screen crosses md
      // (a phone turned on its side).
      gsap.matchMedia().add(LAYOUTS, ({ conditions }) => {
        const mobile = conditions?.mobile;
        const shrinkAt = mobile ? shrink.atMobile : shrink.at;
        const textAt = shrinkAt + shrink.duration * STORY.textAt;
        const sentenceEnd =
          textAt + (lines.length - 1) * line.gap + line.duration + longest * line.stagger;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: STORY_TRIGGER_ID,
            trigger: root,
            start: "top top",
            end: mobile ? STORY.pinMobile : STORY.pin,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        const exit = { autoAlpha: 0, ease: "power2.in", duration: out.duration };
        tl.to(q('[data-story="card-left"]'), { xPercent: -130, ...exit }, out.at)
          .to(q('[data-story="card-right"]'), { xPercent: 130, ...exit }, out.at)
          .to(q('[data-story="heading"]'), { autoAlpha: 0, duration: out.duration * 0.6 }, out.at);

        if (mobile) tl.fromTo(slider, fromHome(), toSlot(), shrinkAt);
        else {
          tl.fromTo(
            slider,
            fromHome(),
            {
              left: () => big.left * vw(),
              top: () => big.top * vh(),
              width: () => big.width * vw(),
              height: () => big.height * vh(),
              ease: "power2.inOut",
              duration: grow.duration,
            },
            grow.at,
          ).to(slider, toSlot(), shrinkAt);
        }

        // 2D moves (force3D: false): with 3D ones every letter on its way up
        // became a compositor layer of its own (40 at once), each clipped by
        // its line, too much for a phone's GPU. Flat, a line simply repaints.
        q("[data-story-line]").forEach((row, i) => {
          tl.fromTo(
            row.querySelectorAll("[data-char]"),
            { y: 0, yPercent: 130 },
            { yPercent: 0, ease: WAVE_EASE, duration: line.duration, stagger: line.stagger, force3D: false },
            textAt + i * line.gap,
          );
        });

        tl.fromTo(
          q('[data-story="note"]'),
          { y: 0, yPercent: 100 },
          { yPercent: 0, ease: "power3.out", duration: note.duration },
          sentenceEnd,
        )
          // The rule is the loader: it fills over the whole text reveal.
          .fromTo(
            q('[data-story="rule"]'),
            { scaleX: 0 },
            { scaleX: 1, transformOrigin: "0% 50%", duration: sentenceEnd + note.duration - textAt },
            textAt,
          )
          .to({}, { duration: hold });
      });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
