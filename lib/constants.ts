// Intro
export const INTRO_MIN_DURATION = 1.2; // s, from 0 to 100 when the files are already in
export const INTRO_HOLD_AT = 90; // the counter waits here until the files are in
// TEMPORARY: false while the intro is being tuned, so F5 replays it. Set back to true.
export const INTRO_SKIP_ON_RELOAD = false;

export const LOGO_TEXT = "MYNDOS";
export const LOGO_SIDE_GAP = 17; // rem, each side
// Measured from Satoshi 500 (canvas measureText, 2026-11-27), in em.
export const LOGO_INK_WIDTH = 4.1678;
// Left side bearing (0.0781) is wider than the right (0.0299): shift left by half
// the difference so the ink, not the advance box, is centred.
export const LOGO_INK_SHIFT = -0.0241;
