import Chars from "@/components/ui/Chars";
import { HERO_TITLE_SHADOW, TOUR_STOPS } from "@/lib/constants";
import { TOUR_TEXT } from "@/lib/tour";

// The tour's stop texts: one block per stop, all in the same place at the
// bottom left of the scene. Every block starts hidden below its own rows; the
// scroll timeline opens it as the camera arrives and closes it as the camera
// leaves (useTourIntro). Reduced motion: not shown.
export default function TourStops() {
  const { titleSize, textSize, textWidth, textShadow } = TOUR_TEXT;

  return (
    <div className="pointer-events-none absolute inset-0 text-bone motion-reduce:hidden">
      {TOUR_STOPS.map(({ title, text }) => (
        <div key={title} data-tour="stop" className="absolute bottom-8 left-8">
          {/* Clipped just below the line (descenders included): letters rise
              out of it. */}
          <h3
            className="font-zodiak leading-[1.1] font-normal whitespace-nowrap [clip-path:inset(-20%_-5%_-8%_-5%)]"
            style={{ fontSize: `${titleSize}vw`, textShadow: HERO_TITLE_SHADOW }}
          >
            <span className="sr-only">{title}</span>
            <Chars text={title} name="tour-title" below />
          </h3>
          {/* Clipped at its bottom edge only; the paragraph's bottom padding
              keeps the shadow under the last line inside the box. */}
          {text && (
            <div
              className="-mb-[0.4em] [clip-path:inset(-0.5em_-0.5em_0)]"
              style={{ fontSize: `${textSize}vw`, width: `${textWidth}vw` }}
            >
              <p
                data-tour="stop-text"
                className="pt-[0.6em] pb-[0.4em] font-satoshi leading-[1.45]"
                style={{ textShadow, transform: "translateY(100%)" }}
              >
                {text}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
