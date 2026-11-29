import CountUp from "@/components/ui/CountUp";
import { BUYING_TEXT, COSTS } from "@/lib/buying";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// Costs, set as the bearings of Architecture's Light and orientation are: each
// cost's name at the left and at the right its line. Only a figure is set
// large, above its line (the 4%, rolling into place: CountUp); where the cost
// is a word, its line stands alone at the right, a size up (or the word, if it
// has no line). The title at the left (5 of 12
// columns), riding down with the scroll as far as the last cost, as the
// process's. Narrow screens: the title above, and each cost's
// name, figure and line one under the other, so the longer lines read from
// the left.
export default function BuyingCosts() {
  return (
    <section aria-labelledby="costs-heading" className="px-8 pt-32 text-obsidian">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="costs-heading" className="font-zodiak text-4xl leading-none font-normal lg:sticky lg:top-32 lg:col-span-5 lg:self-start lg:text-[3vw]">
          {BUYING_TEXT.costs}
        </h2>
        <dl className="border-t border-obsidian/15 lg:col-span-7">
          {COSTS.map(({ label, value, note }) => (
            <div
              key={label}
              className="grid gap-3 border-b border-obsidian/15 py-5 md:flex md:items-baseline md:justify-between md:gap-6"
            >
              <dt className={LABEL}>{label}</dt>
              <dd className="md:max-w-[60%] md:text-right">
                {/\d/.test(value) ? (
                  <>
                    <span className="block font-zodiak text-3xl leading-none lg:text-[2.4vw]">
                      <CountUp text={value} />
                    </span>
                    {note && <span className="mt-2 block font-satoshi text-sm">{note}</span>}
                  </>
                ) : (
                  <span className="block font-satoshi text-base">{note ?? value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
