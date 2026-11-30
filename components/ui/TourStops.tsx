import Chars from "@/components/ui/Chars";
import { HERO_TITLE_SHADOW, TOUR_STOPS } from "@/lib/constants";
import { TOUR_TEXT } from "@/lib/tour";

// A title's sentences: on a phone each takes a line of its own (tour.css).
const sentences = (title: string) => title.split(/(?<=\.)\s+/);

// The tour's stop texts: one block per stop, all in the same place at the
// bottom left of the scene. Every block starts hidden below its own rows; the
// scroll timeline opens it as the camera arrives and closes it as the camera
// leaves (useTourIntro). Reduced motion: not shown. Sizes: tour.css.
export default function TourStops() {
  const { textShadow } = TOUR_TEXT;

  return (
    <div className="pointer-events-none absolute inset-0 text-bone motion-reduce:hidden">
      {TOUR_STOPS.map(({ title, text }) => (
        <div key={title} data-tour="stop" className="tour-stop absolute">
          {/* Clipped just below the line (descenders included): letters rise
              out of it. */}
          <h3
            className="tour-stop-title font-zodiak leading-[1.1] font-normal whitespace-nowrap"
            style={{ textShadow: HERO_TITLE_SHADOW }}
          >
            <span className="sr-only">{title}</span>
            {sentences(title).map((line, i) => (
              <span key={line}>
                {i > 0 && " "}
                <span className="tour-stop-line">
                  <Chars text={line} name="tour-title" below />
                </span>
              </span>
            ))}
          </h3>
          {/* Clipped at its bottom edge only; the paragraph's bottom padding
              keeps the shadow under the last line inside the box. */}
          {text && (
            <div className="tour-stop-text -mb-[0.4em] [clip-path:inset(-0.5em_-0.5em_0)]">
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
