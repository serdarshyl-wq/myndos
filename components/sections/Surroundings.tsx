import QueuedImage from "@/components/ui/QueuedImage";
import SurroundingsCard from "@/components/ui/SurroundingsCard";
import SurroundingsStage from "@/components/ui/SurroundingsStage";
import { SURROUNDINGS_SLIDES, layoutSizes } from "@/lib/constants";

// Section 4. Two slides about the setting, each a text card beside a
// photograph. Slide 1: text left, photograph right. On scroll the stage pins
// and the photograph card slides over to the left; inside it the second
// photograph comes in from the top while the first leaves at the bottom, and
// the second text card rises into the right half (useSurroundings).
// Upright phone: the text card above the photograph; the second text card
// comes down over the first as the second photograph rises over the first.
// The photograph card is two stacked cards that move together, so each can
// keep its own picture for the reduced-motion layout.
// Reduced motion: no pin; slide 1 above slide 2, as they end up.
// Layout: styles/sections/surroundings.css.
export default function Surroundings() {
  const [first, second] = SURROUNDINGS_SLIDES;

  return (
    <section aria-labelledby="surroundings-heading" className="relative z-30 bg-obsidian">
      <h2 id="surroundings-heading" className="sr-only">
        Surroundings
      </h2>
      <SurroundingsStage className="surround-stage">
        <SurroundingsCard
          title={first.title}
          text={first.text}
          className="surround-left surround-text-first bg-obsidian-raised text-bone"
        />
        <SurroundingsCard
          title={second.title}
          text={second.text}
          className="surround-right surround-text-second bg-bone text-obsidian"
          attrs={{ "data-surround": "card" }}
        />
        {[first, second].map((slide, i) => (
          <div
            key={slide.image}
            data-surround="photo"
            className={`relative overflow-hidden rounded-[2rem] surround-right ${i ? "surround-photo-second z-20" : "surround-photo-first z-10"}`}
          >
            <div
              data-surround={i ? "photo-in" : "photo-out"}
              className={`absolute inset-0 ${i ? "surround-picture-in" : ""}`}
            >
              <QueuedImage
                src={slide.image}
                alt={slide.alt}
                // Covered: desktop, a half as tall as the screen; mobile, the
                // screen's width by about 60 % of its height.
                sizes={layoutSizes("max(50vw, calc((100vh - 4rem) * 1.8))", "max(100vw, 108vh)")}
                className="object-cover"
                phoneCut="card"
              />
            </div>
          </div>
        ))}
      </SurroundingsStage>
    </section>
  );
}
