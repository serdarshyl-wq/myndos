"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import PillButton from "@/components/ui/PillButton";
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
    <PillButton
      label={TOUR_SKIP.label}
      onClick={skip}
      attrs={{ "data-tour": "skip" }}
      className="invisible absolute right-8 bottom-8 z-10 opacity-0 motion-reduce:hidden"
    />
  );
}
