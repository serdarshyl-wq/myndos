import { VILLAS_HREF } from "@/lib/constants";

// The footer: full screen, bone. At the left a large title over a short text;
// at the right the site's pages and its social accounts; along the bottom,
// who made the site, that it is a concept, and that its maker takes work.
// It sits behind the final CTA and is uncovered as that scrolls away
// (useFooterReveal); its title rises line by line once most of it is in view.
export const FOOTER = {
  title: ["See you", "in Gümüşlük."], // one entry per line
  text: "Myndos Villas: twenty-four stone villas on the hillside above Gümüşlük, on the Bodrum peninsula.",
  pages: [
    { label: "Villas", href: VILLAS_HREF },
    { label: "Architecture", href: "/architecture" },
    { label: "Location", href: "/location" },
    { label: "Buying in Turkey", href: "/buying-in-turkey" },
    { label: "Contact", href: "/contact" },
  ],
  // TODO: the accounts' real addresses.
  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "X", href: "https://x.com/" },
  ],
  credit: { label: "Made by temnyy", href: "https://temnyy.dev" },
  // Myndos Villas is not a real development: the site is a concept piece.
  concept: "Concept project. Myndos Villas is fictional.",
  note: "Available for freelance projects",
  titleSize: 7, // vw
  rowsAt: 0.4, // the title rises once the footer's top is this far down the screen
};
