import { CONTACT, TEL_HREF, WHATSAPP_URL } from "@/lib/constants";
import type { Picture } from "@/lib/page";

// The Contact page's words: its opening, the form's title, the sales office's
// details (from CONTACT, as the menu has them) and the closing line over its
// photograph.
export const CONTACT_TEXT = {
  title: "Book a viewing",
  intro:
    "Visits are private and by appointment, on site or by video call. Tell us when suits you and we will confirm within one working day.",
  form: "Your visit",
  closing: "We will leave the lights on.",
};

export const CONTACT_DETAILS: { label: string; value: string; href?: string; external?: boolean }[] = [
  { label: "Sales office", value: CONTACT.office },
  { label: "Hours", value: CONTACT.hours },
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phone, href: TEL_HREF },
  { label: "WhatsApp", value: CONTACT.phone, href: WHATSAPP_URL, external: true },
];

export const CONTACT_CLOSING: Picture = {
  src: "/images/s2_luxury_villa.webp",
  alt: "Stone villa with a lit pool and terrace at dusk",
};
