import Image from "next/image";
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
                  sizes={wide ? "(min-width: 1024px) 48vw, calc(100vw - 4rem)" : "(min-width: 1024px) 31vw, calc(100vw - 4rem)"}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 font-satoshi text-sm">
                <RiseRow name="block">
                  {name} · {m2.toFixed(1)} m²
                </RiseRow>
              </figcaption>
            </figure>
          );
        })}
      </RevealStage>
    </section>
  );
}
