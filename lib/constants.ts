// Intro
export const INTRO_MIN_DURATION = 1.2; // s, from 0 to 100 when the files are already in
export const INTRO_HOLD_AT = 90; // the counter waits here until the files are in

export const INTRO_OUTRO_DELAY = 0.4; // s at 100 before the backdrop leaves
export const INTRO_OUTRO_DURATION = 1.1; // s, backdrop wipe and logo move
// GSAP lag smoothing while the intro plays: a frame longer than 50 ms counts
// as 16 ms, so the intro pauses through it rather than skip ahead.
export const INTRO_LAG = [50, 16] as const; // ms

// Wave: letters rise from below their own line and overshoot a little.
// One ease for the intro logo and every WaveLink, so they read as one motion.
export const WAVE_EASE = "back.out(1.6)";
export const WAVE_INTRO = { duration: 1, stagger: 0.07 };
// Same shape, quicker: a link label has up to ~15 letters and answers a hover.
export const WAVE_LINK = { duration: 0.6, stagger: 0.025 };
// Hero photo during the intro outro: starts as a rounded rectangle in the
// middle (inset per side, so 20 = 60 % of the screen) and grows to full
// screen while the photo inside zooms out a little.
export const HERO_MEDIA = {
  at: 0.2, // s into the outro
  duration: 1.4,
  ease: "power3.inOut",
  inset: 20, // % per side
  radius: 32, // px
  zoom: 1.15, // starting scale of the photo, ends at 1
};

// Hero entrance after the intro. Links: the logo's wave, one run across both
// labels. Text lines: each rises out of its own row.
export const HERO_ENTER_AT = 0.6; // share of the intro outro after which it starts
export const HERO_ENTER_LINKS = { duration: 1, stagger: 0.03 };
// Underlines draw in from the left, one link after the other.
export const HERO_ENTER_LINK_LINES = { duration: 1, stagger: 0.15, ease: "power3.inOut" };
export const HERO_ENTER_LINES = { duration: 1, stagger: 0.12, ease: "power4.out" };
export const LINK_LINE = { duration: 0.5, ease: "power3.inOut" };
export const LINK_LINE_LAG = 0.15; // s the new underline starts after the old one leaves

// The mobile layout (globals.css: the `mobile` variant): any screen narrower
// than 1200 px (phones, tablets held upright, smaller tablets on their side);
// from 1200 px (a large tablet on its side, a PC) the desktop layout.
export const MOBILE = "(width < 75rem)";
// gsap.matchMedia conditions for the two layouts: animations built for one
// are built again when the screen changes layout (a tablet turned).
export const LAYOUTS = { mobile: MOBILE, desktop: "(width >= 75rem)" };
// The same for a layout that stacks in the mobile layout while a phone on its
// side keeps the desktop one (globals.css: the `stack` and `land` variants).
export const STACKED = "(width < 75rem) and (orientation: portrait), (width < 75rem) and (height > 31.25rem)";
export const STACK_LAYOUTS = {
  stacked: STACKED,
  side: "(width >= 75rem), (orientation: landscape) and (height <= 31.25rem)",
};
// An image's `sizes` for the two layouts: `desktop` where the desktop layout
// holds, `mobile` elsewhere.
export const layoutSizes = (desktop: string, mobile: string) => `(width >= 75rem) ${desktop}, ${mobile}`;

// About entrance, replayed each time its content scrolls into view (and rewound
// once it is fully off screen). at = seconds after the heading starts.
export const ABOUT_REVEAL = {
  start: "top 75%", // scrolling down: content top reaches 75 % of the screen
  // Mobile: the cards start further down the stage and the fog rise still
  // holds it below its place, so the entrance waits until they are in view.
  startMobile: "top 55%",
  end: "bottom 25%", // scrolling back up: content bottom comes back above 25 %
  // Scrolling back up, rewound where the content has left the screen. Mobile:
  // the fog rise holds it below the screen while its place is still at 65 %
  // of it; well before the start, so a scroll stepping back and on across the
  // start leaves the entrance shown.
  rewindAt: "top bottom",
  rewindAtMobile: "top 65%",
  heading: { scale: 0.6, tween: { duration: 1.2, ease: "expo.out" } },
  cards: {
    at: 0.1,
    scale: 0.7,
    yPercent: 15,
    tween: { duration: 1.2, ease: "expo.out", stagger: 0.08 },
  },
  slider: { at: 0.2, tween: { duration: 1.2, ease: "power2.out" } },
};

// About slider: a new photo every 2 s, sliding in from the right (0.9 s, see Slider).
export const SLIDER_INTERVAL = 2000; // ms

// Tour stops: title + short text, in the order of the camera path (lib/tour.ts:
// TOUR_PATH has the same number of entries). The closing stop is one sentence,
// set as a title.
export const TOUR_STOPS: { title: string; text?: string }[] = [
  {
    title: "The Villa",
    text: "Two floors stepping down the hillside, every room turned towards the sea.",
  },
  {
    title: "Pool & Horizon",
    text: "An infinity edge that meets the Aegean, with the islands on the skyline.",
  },
  {
    title: "Living",
    text: "5.2 metres of sliding glass; the terrace and the pool are one step away.",
  },
  {
    title: "Kitchen & Dining",
    text: "An open kitchen and long table, opening onto the shaded pergola.",
  },
  {
    title: "Master Bedroom",
    text: "On the upper floor, with its own terrace and the sea in view from the bed.",
  },
  {
    title: "Rooftop",
    text: "A lounge and fire table above the living wing, made for long evenings.",
  },
  { title: "Twenty-four villas. One horizon." },
];

// Hero
// How to reach the sales office: the one place for these (the Contact page,
// the menu). Representative values: the project is fictional.
export const CONTACT = {
  office: "On site, above Gümüşlük, Bodrum",
  hours: "Monday to Saturday, 10:00 to 18:00",
  email: "hello@myndos.example",
  phone: "+90 252 000 00 00",
};
// The same number, international format without "+" or spaces.
export const WHATSAPP_URL = "https://wa.me/902520000000";
export const TEL_HREF = "tel:+902520000000";
export const VILLAS_HREF = "/villas";
// Where every "Book a viewing" goes: the Contact page and its form.
export const CONTACT_HREF = "/contact";

// The site's pages and social accounts, as the footer and the menu list them.
// The browser tab's title: the site's name, a long dash, the page's (the
// home page: what the site is).
export const SITE_NAME = "Myndos";
// The live site: shared pages' images and links are given in full on it.
export const SITE_URL = "https://myndos.temnyy.dev";
export const pageTitle = (page: string) => `${SITE_NAME} — ${page}`;
export const HOME_TITLE = pageTitle("Concept Project");
// The picture shown when a page is shared: the villa at dusk (Section 4's
// second slide), cut to 1200 x 630. Architecture and Location share their own
// opening photographs.
export const SHARE_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "A Myndos villa at dusk, its windows and pool lit against the darkening hillside.",
};

export const SITE_PAGES = [
  { label: "Villas", href: VILLAS_HREF },
  { label: "Architecture", href: "/architecture" },
  { label: "Location", href: "/location" },
  { label: "Buying in Turkey", href: "/buying-in-turkey" },
  { label: "Contact", href: "/contact" },
];
// TODO: the accounts' real addresses.
export const INSTAGRAM = { label: "Instagram", href: "https://instagram.com/" };
export const X_ACCOUNT = { label: "X", href: "https://x.com/" };

export const LOGO_TEXT = "MYNDOS";
// Soft dark shadow under the light hero title. In em so it scales with the
// intro logo's transform and matches exactly when it lands.
export const HERO_TITLE_SHADOW = "0 0.02em 0.12em rgba(42, 39, 37, 0.45)";
export const HERO_TITLE_SHADOW_NONE = "0 0.02em 0.12em rgba(42, 39, 37, 0)";
// Left side bearing (0.0781) is wider than the right (0.0299): shift left by half
// the difference so the ink, not the advance box, is centred.
export const LOGO_INK_SHIFT = -0.0241;

// Section 4, Surroundings: two slides, each a title (one entry per line), a
// short text and a photograph.
export const SURROUNDINGS_SLIDES = [
  {
    title: ["Olive groves", "on every side,", "the sea below."],
    text: "The villas sit in a working landscape of olive and pine, with wide gaps between neighbours and the coast a short walk downhill.",
    image: "/images/hero-desktop.webp",
    alt: "A Myndos villa on a hillside of olive trees and maquis above the sea, with islands on the horizon at golden hour.",
  },
  {
    title: ["Quiet", "once the sun", "goes down."],
    text: "No through road and no one overlooking: evenings belong to the terrace, the fire table and the sound of the sea.",
    image: "/images/s2_luxury_villa.webp",
    alt: "A Myndos villa at dusk, its windows and pool lit against the darkening hillside.",
  },
];

// The fog band (components/ui/Clouds.tsx): the image's size, so the band keeps
// its proportions at full width and the sections around it can know its height.
export const CLOUD_BAND = { width: 1024, height: 572 };

// Section 5, Why Myndos: a small label over one sentence (one entry per line).
export const WHY_LABEL = "Why Myndos";
export const WHY_LINES = ["Made to be lived in,", "not looked at."];

// Section 5 part 2: over the harbour photograph, a small label and a title
// (one entry per line).
export const WHY_HARBOUR_LABEL = "Gümüşlük harbour";
export const WHY_HARBOUR_LINES = ["Dinner where", "the boats come in."];

// Section 5 part 2: the slides, one card each, in order. Beside the big card:
// a label, a title (one entry per line), a short text and a line of tags.
export const WHY_SLIDES = [
  {
    image: "/images/s5-harbour.webp",
    alt: "A harbour taverna at sunset: tables laid with linen and carafes on the stone quay, wooden fishing boats moored alongside, islands across the water.",
    label: "The harbour",
    lines: ["Supper at", "the water's edge."],
    text: "Fishing boats tie up beside the tables and dinner runs on until the light is gone. Gümüşlük keeps the slow pace of a fishing village.",
    tags: ["Fish tavernas", "Fishing boats", "Sunset over the islands"],
  },
  {
    image: "/images/s5-myndos.webp",
    alt: "The stone walls of the ancient harbour of Myndos, half under clear water at sunset, islands beyond.",
    label: "Old Myndos",
    lines: ["Walls older", "than the village."],
    text: "The harbour walls of ancient Myndos still run out under the water at the edge of the bay. Swim over them in the morning, when the sea is at its clearest.",
    tags: ["Ancient harbour", "Clear water", "Morning swims"],
  },
  {
    image: "/images/s5-path.webp",
    alt: "A stone path between dry-stone walls and old olive trees, leading down the hillside to the sea and a rocky cove.",
    label: "The hillside",
    lines: ["Old paths", "down to the sea."],
    text: "Dry-stone walls and old olive trees line the paths that wind down the hill to small coves. Taken slowly, they fill an afternoon.",
    tags: ["Olive groves", "Stone paths", "Quiet coves"],
  },
];
