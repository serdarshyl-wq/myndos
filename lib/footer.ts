import { INSTAGRAM, SITE_PAGES } from "@/lib/constants";

// The footer: full screen, bone. At the left a large title over a short text;
// at the right the site's pages and its social accounts; along the bottom,
// who made the site, that it is a concept, and that its maker takes work.
// It sits behind the final CTA and is uncovered as that scrolls away
// (useFooterReveal); its title rises line by line once most of it is in view.
// Layout and sizes: styles/sections/footer.css.
export const FOOTER = {
  title: ["See you", "in Gümüşlük."], // one entry per line
  text: "Myndos Villas: twenty-four stone villas on the hillside above Gümüşlük, on the Bodrum peninsula.",
  pages: SITE_PAGES,
  social: [INSTAGRAM],
  // Myndos Villas is not a real development: the site is a concept piece,
  // and its maker is named as its author (rel="author").
  credit: { label: "Concept project by Temnyy", href: "https://temnyy.dev" },
  concept: "Myndos Villas is fictional.",
  note: "Available for freelance projects",
  rowsAt: 0.4, // the title rises once the footer's top is this far down the screen
  focusScroll: 0.8, // s, the page coming down to a footer link reached with the keyboard
};
