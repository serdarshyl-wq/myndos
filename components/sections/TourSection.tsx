import type { CSSProperties } from "react";
import TourCanvas from "@/components/three/TourCanvas";
import Marquee from "@/components/ui/Marquee";
import TourStage from "@/components/ui/TourStage";
import TourStops from "@/components/ui/TourStops";
import { TOUR_IMAGE, TOUR_INTRO, TOUR_MARQUEE } from "@/lib/tour";

// Section 3. The render of the villa fills the screen but shows only through a
// small window in the middle, in front of a marquee. Once the stage fills the
// screen it pins: the window opens to the full screen (the picture itself never
// moves) while the marquee fades. The 3D scene loads as the section comes near
// and fades in over the render, from the same camera, whenever it is ready;
// the camera then tours the villa, with a title and a short text at each stop.
// Reduced motion / no JS: the small window and the still strip, nothing else.
export default function TourSection() {
  const { text, separator, repeat, size } = TOUR_MARQUEE;
  const { scale, radius } = TOUR_INTRO;

  return (
    <section aria-labelledby="tour-heading" className="relative z-30">
      <h2 id="tour-heading" className="sr-only">
        Villa tour
      </h2>
      <TourStage className="relative h-svh overflow-hidden bg-bone text-obsidian">
        <Marquee
          text={text}
          separator={separator}
          repeat={repeat}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 font-satoshi leading-none font-medium uppercase"
          style={{ fontSize: `${size}rem` }}
          attrs={{ "data-tour": "marquee" }}
        />

        {/* The window: a full-screen box scaled down, with the media inside
            scaled back up by the inverse (globals.css), so the window opens by
            transform alone. */}
        <div
          data-tour="frame"
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{ "--tour-scale": scale, "--tour-radius": `${radius}px` } as CSSProperties}
        >
          <div data-tour="media" className="absolute inset-0 will-change-transform">
            <picture>
              <source type="image/avif" srcSet={TOUR_IMAGE.avif} sizes="100vw" />
              <source type="image/webp" srcSet={TOUR_IMAGE.webp} sizes="100vw" />
              {/* The pipeline's own AVIF + WebP set, served as it is:
                  next/image (unoptimized) cannot offer two formats. */}
              <img
                src={TOUR_IMAGE.src}
                alt={TOUR_IMAGE.alt}
                width={TOUR_IMAGE.width}
                height={TOUR_IMAGE.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
            </picture>
            <TourCanvas />
            <TourStops />
          </div>
        </div>
      </TourStage>
    </section>
  );
}
