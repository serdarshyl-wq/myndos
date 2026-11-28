import Image from "next/image";
import SurroundingsCard from "@/components/ui/SurroundingsCard";
import SurroundingsStage from "@/components/ui/SurroundingsStage";
import { SURROUNDINGS_SLIDES } from "@/lib/constants";

// Card slots of the pinned stage: 2rem from the edges, 0.75rem between the two
// halves (2.375rem = 2rem + half of the gap).
const LEFT =
  "motion-safe:absolute motion-safe:inset-y-8 motion-safe:left-8 motion-safe:w-[calc(50%-2.375rem)]";
const RIGHT =
  "motion-safe:absolute motion-safe:inset-y-8 motion-safe:right-8 motion-safe:w-[calc(50%-2.375rem)]";
// Reduced motion / no pin: the two slides one under the other.
const CELL = "motion-reduce:h-[85svh]";

// Section 4. Two slides about the setting, each a text card beside a
// photograph. Slide 1: text left, photograph right. On scroll the stage pins
// and the photograph card slides over to the left; inside it the second
// photograph comes in from the top while the first leaves at the bottom, and
// the second text card rises into the right half (useSurroundings).
// The photograph card is two stacked cards that move together, so each can
// keep its own picture for the reduced-motion layout.
// Reduced motion: no pin; slide 1 above slide 2, as they end up.
export default function Surroundings() {
  const [first, second] = SURROUNDINGS_SLIDES;

  return (
    <section aria-labelledby="surroundings-heading" className="relative z-30 bg-obsidian">
      <h2 id="surroundings-heading" className="sr-only">
        Surroundings
      </h2>
      <SurroundingsStage className="relative motion-safe:h-svh motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-3 motion-reduce:p-8">
        <SurroundingsCard
          title={first.title}
          text={first.text}
          className={`bg-obsidian-raised text-bone ${LEFT} ${CELL}`}
        />
        <SurroundingsCard
          title={second.title}
          text={second.text}
          className={`bg-bone text-obsidian motion-safe:[transform:translateY(110%)] motion-reduce:col-start-2 motion-reduce:row-start-2 ${RIGHT} ${CELL}`}
          attrs={{ "data-surround": "card" }}
        />
        {[first, second].map((slide, i) => (
          <div
            key={slide.image}
            data-surround="photo"
            className={`relative overflow-hidden rounded-[2rem] ${i ? "z-20 motion-reduce:col-start-1 motion-reduce:row-start-2" : "z-10"} ${RIGHT} ${CELL}`}
          >
            <div
              data-surround={i ? "photo-in" : "photo-out"}
              className={`absolute inset-0 ${i ? "motion-safe:[transform:translateY(-100%)]" : ""}`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                unoptimized
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </SurroundingsStage>
    </section>
  );
}
