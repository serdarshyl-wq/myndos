import CountUp from "@/components/ui/CountUp";
import { BUYING_TEXT, COSTS, DEED_FEE } from "@/lib/buying";
import { BODY } from "@/lib/page";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// Costs: the title at the left (5 of 12 columns), riding down with the scroll
// as far as the last cost, as the process's. At the right first the title
// deed fee, set as a residency threshold is (BuyingResidency) and as large: in
// the first of two columns, a figure rolling into place (CountUp), its name
// under it and its sentence. Under it the other costs, one a row between thin
// rules: the name at the left, its sentence at the right in the second column,
// all the same size. Narrow screens: the title above, and each cost's name
// over its sentence.
export default function BuyingCosts() {
  return (
    <section aria-labelledby="costs-heading" className="px-8 pt-32 text-obsidian">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2
          id="costs-heading"
          className="font-zodiak text-4xl leading-none font-normal lg:sticky lg:top-32 lg:col-span-5 lg:self-start lg:text-[3vw]"
        >
          {BUYING_TEXT.costs}
        </h2>
        <div className="lg:col-span-7">
          <div className="grid gap-12 border-t border-obsidian/15 pt-8 md:grid-cols-2 lg:gap-10">
            <div className="@container flex flex-col">
              {/* The name heads it for screen readers; on the screen the figure comes first. */}
              <h3 className={`order-2 mt-4 ${LABEL}`}>{DEED_FEE.label}</h3>
              <p className="order-1 font-zodiak text-[13cqw] leading-none whitespace-nowrap">
                <CountUp text={DEED_FEE.value} />
              </p>
              <p className={`order-3 mt-6 ${BODY}`}>{DEED_FEE.text}</p>
            </div>
          </div>
          <dl className="mt-16 border-t border-obsidian/15">
            {COSTS.map(({ label, text }) => (
              <div
                key={label}
                className="grid gap-3 border-b border-obsidian/15 py-6 md:grid-cols-2 md:items-baseline lg:gap-10"
              >
                <dt className={LABEL}>{label}</dt>
                <dd className={BODY}>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
