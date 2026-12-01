import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ContactClosing from "@/components/sections/ContactClosing";
import ContactVisit from "@/components/sections/ContactVisit";
import PageIntro from "@/components/sections/PageIntro";
import { CONTACT_TEXT } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("contact");

// Contact, where every "Book a viewing" leads: the opening (no photograph),
// the request form with the sales office's details, and the close.
export default function ContactPage() {
  return (
    <main className="bg-bone">
      <JsonLd page="contact" />
      <PageIntro title={CONTACT_TEXT.title} text={CONTACT_TEXT.intro} />
      <ContactVisit />
      <ContactClosing />
    </main>
  );
}
