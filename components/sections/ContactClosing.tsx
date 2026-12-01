import Image from "next/image";
import { CONTACT_CLOSING, CONTACT_TEXT } from "@/lib/contact";

// The Contact page's close, before the footer: the villa at dusk across the
// whole width, and one line on it at the bottom left, bone over a soft dark
// shade so it reads. No links: the form above is the way on.
export default function ContactClosing() {
  return (
    <section aria-labelledby="contact-closing" className="relative mt-40 h-[80svh] min-h-[28rem] overflow-hidden">
      <Image src={CONTACT_CLOSING.src} alt={CONTACT_CLOSING.alt} fill sizes="max(100vw, 143vh, 50rem)" className="object-cover" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/60 to-transparent" />
      <h2
        id="contact-closing"
        className="absolute bottom-12 left-8 max-w-[16em] font-zodiak text-4xl leading-[1.05] font-normal text-bone lg:text-[3.6vw]"
      >
        {CONTACT_TEXT.closing}
      </h2>
    </section>
  );
}
