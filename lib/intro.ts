import { INTRO_SKIP_ON_RELOAD } from "@/lib/constants";

// Runs in <head> before first paint, so a reload never flashes the intro.
export const INTRO_SKIP_SCRIPT = `try{var n=performance.getEntriesByType("navigation")[0];if((${INTRO_SKIP_ON_RELOAD}&&n&&n.type==="reload")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

export const introSkipped = () =>
  document.documentElement.dataset.intro === "skip";

export const fontsReady = () => document.fonts.ready;
