// Runs in <head> before first paint:
// - every load starts at the top (no scroll restoration on F5);
// - a reload or reduced motion skips the intro, so a reload never flashes it;
//   so does every page but the home page, which alone has an intro;
// - a first visit to the home page locks scrolling until the intro and hero
//   entrance finish (see lib/scroll.ts).
export const INTRO_SKIP_SCRIPT = `try{history.scrollRestoration="manual"}catch(e){}try{var d=document.documentElement,n=performance.getEntriesByType("navigation")[0];if((n&&n.type==="reload")||location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip";else d.setAttribute("data-scroll-lock","")}catch(e){}`;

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
