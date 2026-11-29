import WaveLink from "@/components/ui/WaveLink";
import { CLOSING } from "@/lib/architecture";
import { VILLAS_HREF, WHATSAPP_URL } from "@/lib/constants";

// The Final CTA's links (WaveLink at the same size, with wide capitals), in
// obsidian on the bone page.
const LINK =
  "font-satoshi text-lg leading-none font-semibold tracking-[0.2em] text-obsidian uppercase focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian";

// The page's close, before the footer: one sentence at the left, and at the
// right, on its last line, the way to the villas and to a viewing. Narrow
// screens: the links under the sentence. It has a "Book a viewing" of its
// own: while that is on the screen the header's steps aside (useHeaderCta).
export default function ArchitectureClosing() {
  return (
    <section aria-labelledby="closing-heading" data-own-cta className="px-8 pt-16 pb-40 text-obsidian">
      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
        <h2 id="closing-heading" className="max-w-[16em] font-zodiak text-4xl leading-[1.05] font-normal lg:text-[3.6vw]">
          {CLOSING.text}
        </h2>
        <div className="flex flex-col items-start gap-6">
          <WaveLink href={VILLAS_HREF} label={CLOSING.villas} className={LINK} />
          {/* While this is on the screen the header's own steps aside. */}
          <div data-own-cta-link>
            <WaveLink href={WHATSAPP_URL} label={CLOSING.viewing} external className={LINK} />
          </div>
        </div>
      </div>
    </section>
  );
}
