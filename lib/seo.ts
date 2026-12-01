import type { Metadata } from "next";
import { ABOUT_CARDS } from "@/lib/about";
import { ARCHITECTURE_IMAGE } from "@/lib/architecture";
import { HERO_ALT } from "@/lib/constants";
import { CONTACT_CLOSING } from "@/lib/contact";
import { LOCATION_IMAGE } from "@/lib/location";
import { PLAN_IMAGE } from "@/lib/sitePlanView";

// What search engines, link previews and AI crawlers are told about each page.
// Myndos Villas is a fictional concept project, and nothing here may read as
// a real listing: no real-estate, product, offer, price or business schema.
export const SITE_URL = "https://myndos.temnyy.dev";
export const SITE_NAME = "Myndos Villas";
// Every page's tab title: the page's, a long dash, the site's.
export const TITLE_TEMPLATE = `%s — ${SITE_NAME}`;

const AUTHOR = {
  name: "Serdar Süheyl Yıldız",
  url: "https://temnyy.dev",
  sameAs: [
    "https://www.upwork.com/freelancers/~01d69f29e4f1440521",
    "https://www.instagram.com/temnyy.dev/",
    "https://www.linkedin.com/in/serdar-s%C3%BCheyl-yildiz-215829385/",
    "https://github.com/serdarshyl-wq",
  ],
};

// Each page: its address, its name in the menu (the breadcrumb), its title
// (the home page's in full, the others through TITLE_TEMPLATE), its
// description, and its shared picture, cut to 1200 x 630 from its own
// photographs by scripts/og-images.mjs.
export const PAGES = {
  home: {
    path: "/",
    name: "Home",
    title: "Myndos Villas — Concept Project in Gümüşlük, Bodrum",
    description:
      "A concept project by Temnyy: Myndos Villas, twenty-four fictional stone villas above Gümüşlük, Bodrum, told through a 3D villa tour and scroll-led storytelling.",
    image: { url: "/og/home.jpg", alt: HERO_ALT },
  },
  villas: {
    path: "/villas",
    name: "Villas",
    title: "Site Plan & Villas",
    description:
      "The site plan of Myndos Villas, a concept project: twenty-four fictional stone villas on three terraces above Gümüşlük, with plot sizes, status and floor plans.",
    image: { url: "/og/villas.jpg", alt: PLAN_IMAGE.alt },
  },
  architecture: {
    path: "/architecture",
    name: "Architecture",
    title: "Architecture",
    description:
      "Stone, lime plaster and travertine on a terraced hillside: floor plans, materials and orientation of Myndos Villas, a concept project above Gümüşlük, Bodrum.",
    image: { url: "/og/architecture.jpg", alt: ARCHITECTURE_IMAGE.alt },
  },
  location: {
    path: "/location",
    name: "Location",
    title: "Location",
    description:
      "Gümüşlük, on the ancient city of Myndos at the tip of the Bodrum Peninsula: the setting, routes and distances behind Myndos Villas, a fictional concept project.",
    image: { url: "/og/location.jpg", alt: LOCATION_IMAGE.alt },
  },
  buying: {
    path: "/buying-in-turkey",
    name: "Buying in Turkey",
    title: "Buying in Turkey",
    description:
      "How foreign buyers purchase property in Turkey: process, costs, residency and citizenship, as of November 2026. Written for Myndos Villas, a concept project.",
    image: { url: "/og/buying.jpg", alt: ABOUT_CARDS[0].alt },
  },
  contact: {
    path: "/contact",
    name: "Contact",
    title: "Contact",
    description:
      "How a viewing would be arranged, on site above Gümüşlük or by video call. Myndos Villas is a fictional concept project by Temnyy; nothing here is for sale.",
    image: { url: "/og/contact.jpg", alt: CONTACT_CLOSING.alt },
  },
};
export type PageKey = keyof typeof PAGES;

// A page's metadata: title, description, canonical address, and its link
// preview (Open Graph, X card).
export function pageMetadata(key: PageKey): Metadata {
  const { path, title, description, image } = PAGES[key];
  const home = key === "home";
  const shared = home ? title : TITLE_TEMPLATE.replace("%s", title);
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shared,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en",
      type: "website",
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: shared, description, images: [image.url] },
  };
}

// The page's structured data, one graph: the site, the site as a concept
// work, its author, and on an inner page the way back to the home page.
export function pageGraph(key: PageKey) {
  const home = `${SITE_URL}/`;
  const person = { "@id": `${AUTHOR.url}/#person` };
  const { path, name } = PAGES[key];
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: home,
      name: SITE_NAME,
      description: PAGES.home.description,
      inLanguage: "en",
      creator: person,
      author: person,
    },
    {
      "@type": "CreativeWork",
      "@id": `${SITE_URL}/#work`,
      url: home,
      name: SITE_NAME,
      genre: "Concept project",
      description: PAGES.home.description,
      inLanguage: "en",
      creator: person,
      author: person,
    },
    { "@type": "Person", "@id": person["@id"], name: AUTHOR.name, url: AUTHOR.url, sameAs: AUTHOR.sameAs },
  ];
  if (key !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: PAGES.home.name, item: home },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
