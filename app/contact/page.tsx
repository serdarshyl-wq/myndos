import type { Metadata } from "next";
import { SHARE_IMAGE, pageTitle } from "@/lib/constants";
import ContactClosing from "@/components/sections/ContactClosing";
import ContactVisit from "@/components/sections/ContactVisit";
import PageIntro from "@/components/sections/PageIntro";
import { CONTACT_TEXT } from "@/lib/contact";

const name = "Contact";
const title = pageTitle(name);
const description = "Arrange a private viewing of Myndos Villas, on site above Gümüşlük or by video call.";

export const metadata: Metadata = {
  title: name,
  description,
  openGraph: { title, description, type: "website", images: [SHARE_IMAGE] },
};

// Contact, where every "Book a viewing" leads: the opening (no photograph),
// the request form with the sales office's details, and the close.
export default function ContactPage() {
  return (
    <main className="bg-bone">
      <PageIntro title={CONTACT_TEXT.title} text={CONTACT_TEXT.intro} />
      <ContactVisit />
      <ContactClosing />
    </main>
  );
}
