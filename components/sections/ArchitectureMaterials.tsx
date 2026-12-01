import Image from "next/image";
import RevealStage from "@/components/ui/RevealStage";
import RiseRow from "@/components/ui/RiseRow";
import { ARCHITECTURE_TEXT, MATERIALS } from "@/lib/architecture";
import { BODY } from "@/lib/page";

// The materials, after "Made of the place": a palette of five cards side by
// side, each a close-up (cropped to 3:4), its name and where it is used.
// Narrow screens: two columns, the fifth card across both (its picture 16:9).
// The pictures open as windows and the rows rise, as the principles' do
// (useBlockReveal); with reduced motion everything simply stands.
export default function ArchitectureMaterials() {
  return (
    <section aria-labelledby="materials-heading" className="px-8 pt-32 text-obsidian">
      <h2 id="materials-heading" className="font-zodiak text-4xl leading-none font-normal lg:text-[3vw]">
        Materials
      </h2>
      <p className={`mt-4 mb-10 ${BODY}`}>{ARCHITECTURE_TEXT.materials}</p>
      <RevealStage className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-5 lg:gap-6">
        {MATERIALS.map(({ title, image, facts }, i) => {
          const last = i === MATERIALS.length - 1;
          return (
            <article key={title} data-block className={last ? "col-span-2 lg:col-span-1" : ""}>
              <div
                data-block-window
                className={`relative overflow-hidden rounded-2xl [content-visibility:auto] ${last ? "aspect-video lg:aspect-[3/4]" : "aspect-[3/4]"}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  // Covered: a 3:4 box asks 2.4 times its width of the 16:9 photograph.
                  sizes={last ? "(min-width: 1024px) 43vw, calc(100vw - 4rem)" : "(min-width: 1024px) 43vw, 120vw"}
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 font-zodiak text-2xl leading-[1.05] font-normal lg:text-[1.6vw]">
                <RiseRow name="block">{title}</RiseRow>
              </h3>
              {facts.map((fact) => (
                <p key={fact} className="mt-3 font-satoshi text-sm leading-[1.45]">
                  <RiseRow name="block">{fact}</RiseRow>
                </p>
              ))}
            </article>
          );
        })}
      </RevealStage>
    </section>
  );
}
