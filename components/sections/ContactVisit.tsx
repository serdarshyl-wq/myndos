import ContactForm from "@/components/ui/ContactForm";
import WaveLink from "@/components/ui/WaveLink";
import { CONTACT_DETAILS, CONTACT_TEXT } from "@/lib/contact";
import { BODY } from "@/lib/page";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";
const LINK = `${BODY} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian`;

// The Contact page's body, laid out as the other inner pages' sections are:
// the title at the left (5 of 12 columns), riding down with the scroll
// (sticky, under the header); at the right the request form, and under it
// the sales office's details, one a row between thin rules, the name at the
// left and the value in the second column (as Buying in Turkey's costs).
// Narrow screens: the title above, each name over its value.
export default function ContactVisit() {
  return (
    <section aria-labelledby="visit-heading" className="px-8 pt-32 text-obsidian">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2
          id="visit-heading"
          className="font-zodiak text-4xl leading-none font-normal lg:sticky lg:top-32 lg:col-span-5 lg:self-start lg:text-[3vw]"
        >
          {CONTACT_TEXT.form}
        </h2>
        <div className="lg:col-span-7">
          <div className="border-t border-obsidian/15 pt-8">
            <ContactForm />
          </div>
          <dl className="mt-24 border-t border-obsidian/15">
            {CONTACT_DETAILS.map(({ label, value, href, external }) => (
              <div key={label} className="grid gap-3 border-b border-obsidian/15 py-6 md:grid-cols-2 md:items-baseline lg:gap-10">
                <dt className={LABEL}>{label}</dt>
                <dd className={BODY}>
                  {href ? <WaveLink href={href} label={value} external={external} className={LINK} /> : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
