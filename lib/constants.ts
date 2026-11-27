// Intro
export const INTRO_MIN_DURATION = 1.2; // s, from 0 to 100 when the files are already in
export const INTRO_HOLD_AT = 90; // the counter waits here until the files are in
// TEMPORARY: false while the intro is being tuned, so F5 replays it. Set back to true.
export const INTRO_SKIP_ON_RELOAD = false;

export const INTRO_OUTRO_DELAY = 0.4; // s at 100 before the backdrop leaves
export const INTRO_OUTRO_DURATION = 1.1; // s, backdrop wipe and logo move

// Wave: letters rise from below their own line and overshoot a little.
// One ease for the intro logo and every WaveLink, so they read as one motion.
export const WAVE_EASE = "back.out(1.6)";
export const WAVE_INTRO = { duration: 1, stagger: 0.07 };
// Same shape, quicker: a link label has up to ~15 letters and answers a hover.
export const WAVE_LINK = { duration: 0.6, stagger: 0.025 };
export const LINK_LINE = { duration: 0.5, ease: "power3.inOut" };

// Hero
// TODO: real WhatsApp number, international format without "+" or spaces (wa.me/905xxxxxxxxx).
export const WHATSAPP_URL = "https://wa.me/";
export const VILLAS_HREF = "/villas";

// Same values as --color-bone / --color-obsidian in globals.css; GSAP needs them in JS.
export const COLOR_BONE = "#ede6d6";
export const COLOR_OBSIDIAN = "#2a2725";

export const LOGO_TEXT = "MYNDOS";
// Soft dark shadow under the light hero title. In em so it scales with the
// intro logo's transform and matches exactly when it lands.
export const HERO_TITLE_SHADOW = "0 0.02em 0.12em rgba(42, 39, 37, 0.45)";
export const HERO_TITLE_SHADOW_NONE = "0 0.02em 0.12em rgba(42, 39, 37, 0)";
export const LOGO_SIDE_GAP = 17; // rem, each side
// Measured from Satoshi 500 (canvas measureText, 2026-11-27), in em.
export const LOGO_INK_WIDTH = 4.1678;
// Left side bearing (0.0781) is wider than the right (0.0299): shift left by half
// the difference so the ink, not the advance box, is centred.
export const LOGO_INK_SHIFT = -0.0241;
