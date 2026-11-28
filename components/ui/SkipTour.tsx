"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TOUR_TRIGGER_ID } from "@/hooks/useTourIntro";
import { TOUR_SKIP } from "@/lib/tour";
import { scrollToY } from "@/lib/scroll";

// Bottom right of the pinned tour: scrolls quickly through the rest of the
// tour to its final frame. Hidden until the tour starts and once it reaches
// its last stop (useTourIntro). Reduced motion: there is no tour, so no button.
export default function SkipTour() {
  const skip = () => {
    const tour = ScrollTrigger.getById(TOUR_TRIGGER_ID);
    if (tour) scrollToY(tour.end, TOUR_SKIP.duration);
  };

  return (
    <button
      type="button"
      data-tour="skip"
      onClick={skip}
      className="group invisible absolute right-8 bottom-8 z-10 overflow-hidden rounded-full font-satoshi text-base font-medium text-obsidian opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone motion-reduce:hidden"
    >
      <span className="block bg-bone px-6 py-3">{TOUR_SKIP.label}</span>
      {/* Hover / focus: obsidian rises from the bottom edge, and where it
          has risen the label is bone: the colours invert along one line. It
          overhangs the button by a pixel, and the bone sits on the label below it
          rather than on the button, so the rounded clip leaves no bone rim. */}
      <span
        aria-hidden
        className="absolute -inset-px flex items-center justify-center bg-obsidian text-bone transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
      >
        {TOUR_SKIP.label}
      </span>
    </button>
  );
}
