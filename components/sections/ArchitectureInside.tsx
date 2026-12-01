import Image from "next/image";
import CountUp from "@/components/ui/CountUp";
import RevealStage from "@/components/ui/RevealStage";
import RiseRow from "@/components/ui/RiseRow";
import { INSIDE } from "@/lib/architecture";
import { PLAN_FLOORS } from "@/lib/floorPlans";

// Each room's name and net area, from the floor plans.
const rooms = new Map(PLAN_FLOORS.flatMap(({ items }) => items).map((item) => [item.id, item]));

// Inside, after light and orientation: five rooms, two across the page
// (16:9), three under them (4:3), each captioned with its name and net area.
// Narrow screens: one column. The pictures open as windows and the captions
// rise, as the principles' do (useBlockReveal); with reduced motion they
// simply stand.
export default function ArchitectureInside() {
  return (
    <section aria-labelledby="inside-heading" className="px-8 pb-32 text-obsidian">
      <h2 id="inside-heading" className="mb-10 font-zodiak text-4xl leading-none font-normal lg:text-[3vw]">
        Inside
      </h2>
      <RevealStage className="grid gap-x-6 gap-y-12 lg:grid-cols-6">
        {INSIDE.map(({ room, image }, i) => {
          const { name, m2 } = rooms.get(room)!;
          const wide = i < 2;
          return (
            <figure key={room} data-block className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
              <div
                data-block-window
                className={`relative overflow-hidden rounded-[2rem] [content-visibility:auto] ${wide ? "aspect-video" : "aspect-[4/3]"}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  // Covered: a 4:3 box asks 1.35 times its width of the 16:9 photograph.
                  sizes={wide ? "(min-width: 1024px) 48vw, calc(100vw - 4rem)" : "(min-width: 1024px) 42vw, calc((100vw - 4rem) * 1.35)"}
                  className="object-cover"
                />
              </div>
              {/* As the bearings in Light and orientation: a rule, the name at
                  the left, the net area a little larger at the right, its unit
                  small and raised. The area counts up (CountUp). */}
              <figcaption className="mt-5 flex items-baseline justify-between gap-6 border-t border-obsidian/15 pt-4 font-zodiak leading-none font-normal">
                <span className="text-2xl lg:text-[1.6vw]">
                  <RiseRow name="block">{name}</RiseRow>
                </span>
                <span className="text-3xl lg:text-[2vw]">
                  <RiseRow name="block">
                    <CountUp text={m2.toFixed(1)} />
                    <span className="ml-[0.15em] align-top text-[0.45em]">m²</span>
                  </RiseRow>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </RevealStage>
    </section>
  );
}
