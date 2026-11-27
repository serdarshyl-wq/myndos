import { INTRO_SKIP_ON_RELOAD } from "@/lib/constants";

// Runs in <head> before first paint, so a reload never flashes the intro.
export const INTRO_SKIP_SCRIPT = `try{var n=performance.getEntriesByType("navigation")[0];if((${INTRO_SKIP_ON_RELOAD}&&n&&n.type==="reload")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

export const introSkipped = () =>
  document.documentElement.dataset.intro === "skip";

// Hides the intro layer and shows the hero logo (see globals.css); it also
// keeps the intro from replaying after client-side navigation.
export const finishIntro = () => {
  document.documentElement.dataset.intro = "skip";
};

export const fontsReady = () => document.fonts.ready;

// decode() waits for the download too; a failed image must not hold the intro.
export const imageReady = (img: HTMLImageElement | null) =>
  img ? img.decode().catch(() => undefined) : Promise.resolve();
