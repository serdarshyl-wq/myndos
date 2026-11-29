import Image from "next/image";
import RevealStage from "@/components/ui/RevealStage";
import RiseRow from "@/components/ui/RiseRow";
import { BODY, slug, type Block } from "@/lib/page";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] uppercase";

type Props = {
  blocks: Block[];
  // The section's own heading, for screen readers only (the principles);
  // without one each block's title heads the section.
  label?: string;
  flip?: boolean; // the first photograph at the right
};

// Blocks of a photograph (7 of 12 columns) and beside it the title, its
// text and its facts, the sides swapping from block to block. Narrow
// screens: the photograph above its text. The photograph opens as a window
// and the rows rise as it comes up (useBlockReveal); with reduced motion
// everything simply stands. The Architecture page's principles, the
// Location page's Myndos and village.
export default function FeatureBlocks({ blocks, label, flip = false }: Props) {
  const Title = label ? "h3" : "h2";
  const heading = slug(label ?? blocks[0].title);

  return (
    <section aria-labelledby={heading} className="px-8 pt-32 text-obsidian">
      {label && (
        <h2 id={heading} className="sr-only">
          {label}
        </h2>
      )}
      <RevealStage className="flex flex-col gap-24 lg:gap-40">
        {blocks.map(({ title, image, text, facts }, i) => {
          const right = (i % 2 === 1) !== flip;
          return (
            <article key={title} data-block className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div
                data-block-window
                className={`relative aspect-video overflow-hidden rounded-[2rem] [content-visibility:auto] lg:col-span-7 ${right ? "lg:col-start-6" : ""}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, calc(100vw - 4rem)"
                  className="object-cover"
                />
              </div>
              <div className={`lg:col-span-5 lg:row-start-1 ${right ? "lg:col-start-1" : "lg:col-start-8"}`}>
                <Title
                  id={label ? undefined : slug(title)}
                  className="font-zodiak text-4xl leading-[1.05] font-normal lg:text-[3.6vw]"
                >
                  <RiseRow name="block">{title}</RiseRow>
                </Title>
                {text && (
                  <p className={`mt-6 ${BODY}`}>
                    <RiseRow name="block">{text}</RiseRow>
                  </p>
                )}
                {facts.length > 0 && (
                  <ul className="mt-8 border-t border-obsidian/15">
                    {facts.map((fact) => (
                      <li key={fact} className={`border-b border-obsidian/15 py-3 ${LABEL}`}>
                        <RiseRow name="block">{fact}</RiseRow>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </RevealStage>
    </section>
  );
}
