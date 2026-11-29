import Image from "next/image";
import PrinciplesStage from "@/components/ui/PrinciplesStage";
import RiseRow from "@/components/ui/RiseRow";
import { PRINCIPLES } from "@/lib/architecture";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] uppercase";

// The three principles, one block each: the photograph (7 of 12 columns) and
// beside it the title, its short text and the facts, the sides swapping from
// block to block. Narrow screens: the photograph above its text. The
// photograph opens as a window and the rows rise as it comes up
// (usePrinciples); with reduced motion everything simply stands.
export default function ArchitecturePrinciples() {
  return (
    <section aria-labelledby="principles-heading" className="px-8 pt-32 text-obsidian">
      {/* TODO: copy */}
      <h2 id="principles-heading" className="sr-only">
        Principles
      </h2>
      <PrinciplesStage className="flex flex-col gap-24 lg:gap-40">
        {PRINCIPLES.map(({ title, image, facts }, i) => (
          <article key={title} data-principle className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div
              data-principle-window
              className={`relative aspect-video overflow-hidden rounded-[2rem] lg:col-span-7 ${i % 2 ? "lg:col-start-6" : ""}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, calc(100vw - 4rem)"
                className="object-cover"
              />
            </div>
            <div className={`lg:col-span-5 lg:row-start-1 ${i % 2 ? "lg:col-start-1" : "lg:col-start-8"}`}>
              <h3 className="font-zodiak text-4xl leading-[1.05] font-normal lg:text-[3.6vw]">
                <RiseRow name="principle">{title}</RiseRow>
              </h3>
              {/* TODO: copy (short text) */}
              <ul className="mt-8 border-t border-obsidian/15">
                {facts.map((fact) => (
                  <li key={fact} className={`border-b border-obsidian/15 py-3 ${LABEL}`}>
                    <RiseRow name="principle">{fact}</RiseRow>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </PrinciplesStage>
    </section>
  );
}
