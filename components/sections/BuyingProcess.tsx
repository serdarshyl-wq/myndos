import RevealStage from "@/components/ui/RevealStage";
import RiseRow from "@/components/ui/RiseRow";
import { BUYING_TEXT, STEPS } from "@/lib/buying";
import { BODY } from "@/lib/page";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// The process: its title at the left (5 of 12 columns), the six steps at the
// right, one under the other between thin rules, each its number, its title
// and its sentence. As a step comes up the screen its rows rise into place one
// after the other (useBlockReveal, each step a block); with reduced motion
// they simply stand. Wide screens: the title rides down with the scroll
// (sticky, under the header) as far as the last step. Narrow screens: the
// title above.
export default function BuyingProcess() {
  return (
    <section aria-labelledby="process-heading" className="px-8 pt-32 text-obsidian">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="process-heading" className="font-zodiak text-4xl leading-none font-normal lg:sticky lg:top-32 lg:col-span-5 lg:self-start lg:text-[3vw]">
          {BUYING_TEXT.process}
        </h2>
        <RevealStage className="lg:col-span-7">
          <ol className="border-t border-obsidian/15">
            {STEPS.map(({ title, text }, i) => (
              <li
                key={title}
                data-block
                className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-obsidian/15 py-8 lg:grid-cols-[5rem_1fr]"
              >
                {/* The list itself numbers the steps for screen readers. */}
                <span aria-hidden className={`tabular-nums ${LABEL}`}>
                  <RiseRow name="block">{String(i + 1).padStart(2, "0")}</RiseRow>
                </span>
                <div>
                  <h3 className="font-zodiak text-2xl leading-[1.05] font-normal lg:text-[1.6vw]">
                    <RiseRow name="block">{title}</RiseRow>
                  </h3>
                  <p className={`mt-3 max-w-[40em] ${BODY}`}>
                    <RiseRow name="block">{text}</RiseRow>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </RevealStage>
      </div>
    </section>
  );
}
