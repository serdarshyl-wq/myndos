import QueuedImage from "@/components/ui/QueuedImage";
import TourCanvas from "@/components/three/TourCanvas";
import TourImages from "@/components/ui/TourImages";
import Marquee from "@/components/ui/Marquee";
import SkipTour from "@/components/ui/SkipTour";
import TourStage from "@/components/ui/TourStage";
import TourStops from "@/components/ui/TourStops";
import { TOUR_IMAGE, TOUR_MARQUEE } from "@/lib/tour";

// Section 3. A photograph of the villa fills the screen but shows only through
// a small window in the middle, in front of a marquee. Once the stage fills the
// screen it pins: the window opens to the full screen (the picture itself never
// moves) while the marquee fades. The 3D scene loads under the photograph as
// the section comes near; when the camera sets off the photograph fades out
// and the camera tours the villa, with a title and a short text at each stop.
// Reduced motion / no JS: the small window and the still strip, nothing else.
// Layout: styles/sections/tour.css.
export default function TourSection() {
  const { text, separator, repeat } = TOUR_MARQUEE;

  return (
    <section aria-labelledby="tour-heading" className="relative z-30">
      <h2 id="tour-heading" className="sr-only">
        Villa tour
      </h2>
      <TourStage className="tour-stage relative overflow-hidden bg-bone text-obsidian">
        <Marquee
          text={text}
          separator={separator}
          repeat={repeat}
          className="tour-marquee absolute inset-x-0 -translate-y-1/2 font-satoshi leading-none font-medium uppercase"
          attrs={{ "data-tour": "marquee" }}
        />

        {/* The window: a full-screen box scaled down, with the media inside
            scaled back up by the inverse (tour.css), so the window opens by
            transform alone. */}
        <div data-tour="frame" className="tour-frame absolute inset-0 overflow-hidden will-change-transform">
          <div data-tour="media" className="tour-media absolute inset-0 will-change-transform">
            <TourCanvas />
            {/* Over the 3D scene until the camera sets off (tour.css). */}
            <QueuedImage
              src={TOUR_IMAGE.src}
              alt={TOUR_IMAGE.alt}
              // Cover: on a portrait screen it is as wide as 179 % of the
              // screen's height (2752 x 1536).
              sizes="max(100vw, 179vh)"
              attrs={{ "data-tour": "hero" }}
              className="object-cover"
              phoneCut="screen"
            />
            <TourImages />
            <TourStops />
          </div>
        </div>
        <SkipTour />
      </TourStage>
    </section>
  );
}
