"use client";

import QueuedImage from "@/components/ui/QueuedImage";
import { useTourMode } from "@/hooks/useTourMode";
import { TOUR_PATH } from "@/lib/tour";

// The image tour's photographs (lib/tourMode.ts): one for each stop after the
// first, stacked over the opening one. Each stays hidden until the stop
// before it begins (useTourIntro); the image queue has all of them in before
// the section is reached (lib/imageQueue.ts).
// Decorative: each stop's text says what it shows. Under the stop texts, a
// gradient. Reduced motion: none of it, the opening window stays.
export default function TourImages() {
  const mode = useTourMode();
  if (mode !== "images") return null;

  return (
    <div className="absolute inset-0 motion-reduce:hidden">
      {TOUR_PATH.slice(1).map(
        ({ room }) =>
          room && (
            // will-change: each keeps its layer once its zoom has settled;
            // dropping it then made the GPU draw the photograph again.
            <div key={room.image} data-tour="image" hidden className="absolute inset-0 will-change-transform">
              <QueuedImage src={room.image} alt="" sizes="max(100vw, 179vh)" className="object-cover" phoneCut="screen" />
            </div>
          ),
      )}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-t from-obsidian/55 to-transparent"
      />
    </div>
  );
}
