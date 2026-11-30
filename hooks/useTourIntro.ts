import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLateGSAP } from "@/hooks/useLateGSAP";
import { WAVE_EASE } from "@/lib/constants";
import { TOUR_INTRO, TOUR_PATH, TOUR_SKIP, TOUR_TEXT, TOUR_TIMING, tourSchedule } from "@/lib/tour";
import { setTourView, type TourView } from "@/lib/tourView";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Lets the skip button find where the tour ends.
export const TOUR_TRIGGER_ID = "tour";

// Section 3, scrubbed by scroll while the stage is pinned. First the window on
// the render opens from its small frame to the full screen while the marquee
// fades (only --tour-open is tweened; tour.css turns it into the window's
// and the picture's transforms). Then the tour: the camera rests at every stop
// and travels to the next in between; at a stop with a room it flies straight
// to the glass, stays inside the room, and backs out again. The timeline only
// moves three numbers (lib/tourView); the 3D scene follows them. Each stop's
// text opens (the title in the intro logo's letter wave, the text rising out
// of its own row) and sinks back at the times lib/tour.ts: tourSchedule gives:
// with the camera's arrival and departure outside, with the room inside.
// Reduced motion: none of it; the small window and the still strip remain.
export function useTourIntro(stage: RefObject<HTMLElement | null>, reduced: boolean) {
  useLateGSAP(
    () => {
      const root = stage.current;
      if (reduced || !root) return;
      const q = gsap.utils.selector(root);
      const { grow, ease, marqueeOut } = TOUR_INTRO;
      const { leg, travelEase, dive, room, back, roomEase, heroOut } = TOUR_TIMING;
      const { stops, end } = tourSchedule();
      const last = stops.length - 1;
      const view: TourView = { travel: 0, dive: 0, room: 0 };

      const timeline = gsap
        .timeline({
          defaults: { ease: "none" },
          onUpdate: () => setTourView(view),
          scrollTrigger: {
            id: TOUR_TRIGGER_ID,
            trigger: root,
            start: "top top",
            end: `+=${end * 100}%`,
            pin: true,
            scrub: true,
          },
        })
        .fromTo(
          q('[data-tour="frame"]'),
          { "--tour-open": 0 },
          { "--tour-open": 1, ease, duration: grow },
          0,
        )
        .to(q('[data-tour="marquee"]'), { autoAlpha: 0, duration: grow * marqueeOut }, 0)
        // The last stop's rest: the timeline ends with it.
        .to({}, { duration: end - stops[last].arrive }, stops[last].arrive)
        // The skip button: with the tour, gone at its last stop.
        .fromTo(
          q('[data-tour="skip"]'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: TOUR_SKIP.fade },
          grow,
        )
        .to(q('[data-tour="skip"]'), { autoAlpha: 0, duration: TOUR_SKIP.fade }, stops[last].arrive)
        // The photograph gives way to the 3D scene; then the camera sets off.
        .fromTo(
          q('[data-tour="hero"]'),
          { "--tour-hero-out": 0 },
          { "--tour-hero-out": 1, duration: heroOut },
          stops[0].depart - heroOut,
        );

      stops.forEach(({ arrive, inside, out, depart }, i) => {
        if (TOUR_PATH[i].room) {
          timeline
            .to(view, { dive: 1, ease: roomEase, duration: dive }, arrive)
            .to(view, { room: 1, ease: roomEase, duration: room }, inside);
          // Out again (not at the last stop, where the tour ends inside): the
          // push unwinds as the camera backs away.
          if (i < last) {
            timeline
              .to(view, { room: 0, ease: roomEase, duration: back }, out)
              .to(view, { dive: 0, ease: roomEase, duration: back }, out);
          }
        }
        if (i < last) {
          timeline.to(view, { travel: i + 1, ease: travelEase, duration: leg }, depart);
        }
      });

      // The stop texts play in time, not with the scroll: each opens over its
      // own seconds once the scroll reaches its opening point, and closes the
      // same way (faster) once the scroll reaches its closing point, in
      // either direction. So they come in smoothly however fast one scrolls.
      const { open: openTime, close: closeSpeed, textEase } = TOUR_TEXT;
      const spacer = root.parentElement ?? root; // the pin spacer
      const at = (screens: number) => () => `top+=${screens * innerHeight} top`;
      q('[data-tour="stop"]').forEach((block: HTMLElement, i: number) => {
        const chars = block.querySelectorAll("[data-char]");
        const text = block.querySelector('[data-tour="stop-text"]');
        const letter = openTime.letter;
        const reveal = gsap
          .timeline({ paused: true })
          .fromTo(
            chars,
            { y: 0, yPercent: 110 },
            {
              yPercent: 0,
              ease: WAVE_EASE,
              duration: letter,
              stagger: (openTime.title - letter) / Math.max(chars.length - 1, 1),
              // 2D moves: with 3D ones every rising letter became a compositor
              // layer of its own, too many for a phone's GPU (as in About).
              force3D: false,
            },
            0,
          );
        if (text) {
          reveal.fromTo(
            text,
            { y: 0, yPercent: 100 },
            { yPercent: 0, ease: textEase, duration: openTime.text },
            openTime.title - openTime.text * 0.5,
          );
        }
        const show = () => reveal.timeScale(1).play();
        const hide = () => reveal.timeScale(closeSpeed).reverse();
        const { open, close } = stops[i].text;
        ScrollTrigger.create({
          trigger: spacer,
          start: at(open),
          // The last stop keeps its text: the section scrolls away with it.
          end: i === last ? "max" : at(close),
          onEnter: show,
          onEnterBack: show,
          onLeave: hide,
          onLeaveBack: hide,
        });
      });

      return () => setTourView({ travel: 0, dive: 0, room: 0 });
    },
    { scope: stage, dependencies: [reduced], revertOnUpdate: true },
  );
}
