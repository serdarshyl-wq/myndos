import CountUp from "@/components/ui/CountUp";
import { BUYING_TEXT, THRESHOLDS } from "@/lib/buying";
import { BODY } from "@/lib/page";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// Residency and citizenship: the title at the left (5 of 12 columns) and at
// the right the two thresholds side by side, each a large figure rolling into
// place (CountUp), its name under it and its sentence. Narrow screens: one
// under the other, under the title.
export default function BuyingResidency() {
  return (
    <section aria-labelledby="residency-heading" className="px-8 pt-32 text-obsidian">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="residency-heading" className="font-zodiak text-4xl leading-none font-normal lg:col-span-5 lg:text-[3vw]">
          {BUYING_TEXT.residency}
        </h2>
        <div className="grid gap-12 border-t border-obsidian/15 pt-8 md:grid-cols-2 lg:col-span-7 lg:gap-10">
          {THRESHOLDS.map(({ value, label, text }) => (
            <div key={label} className="@container flex flex-col">
              {/* The name heads it for screen readers; on the screen the figure comes first. */}
              <h3 className={`order-2 mt-4 ${LABEL}`}>{label}</h3>
              {/* Sized by its own column, so "USD 400,000" fills most of it at any width and never runs over. */}
              <p className="order-1 font-zodiak text-[13cqw] leading-none whitespace-nowrap">
                <CountUp text={value} />
              </p>
              <p className={`order-3 mt-6 ${BODY}`}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
