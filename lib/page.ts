// What the site's inner pages share: their running text, the blocks they
// are made of (a photograph beside a title, its text and its facts), and the
// close's two links.

// Running text: Satoshi, at the size of Section 4's card text (never under
// 1rem).
export const BODY = "font-satoshi text-base leading-[1.6] lg:text-[max(0.95vw,1rem)]";

export type Picture = { src: string; alt: string };
// An inner page's opening photograph (components/sections/PageIntro.tsx),
// across the page inside its margins.
export const PAGE_INTRO_SIZES = "calc(100vw - 4rem)";

// A block: a photograph, a title, its text and the lines under it.
export type Block = {
  title: string;
  image: Picture;
  text?: string;
  facts: string[];
};

export const CLOSING_LINKS = {
  villas: "See the villas",
  viewing: "Book a viewing", // where every "Book a viewing" goes (CONTACT_HREF)
};

// An id from a title: "Built on Myndos" -> "built-on-myndos".
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
