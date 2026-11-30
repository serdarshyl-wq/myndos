import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clearTransition, playTransition } from "@/lib/playTransition";
import { jumpTo } from "@/lib/scroll";
import { PAGE_COVERED, PAGE_NAMES, TRANSITION } from "@/lib/transition";

// One page transition, start to end, independent of React. The caller hands
// it the overlay, the address and how to change the page (Next's router);
// it plays the clouds (playTransition) and, while they cover the screen,
// changes the page. It never leaves the clouds up nor the visitor on the page
// they were leaving, whatever goes wrong.

type Go = {
  overlay: HTMLElement;
  live: HTMLElement | null;
  url: URL;
  reduced: boolean;
  push: (address: string) => void;
};

// Next keeps the pages left behind in the document, hidden: only what is
// shown counts.
const shown = (el: Element) => el.getClientRects().length > 0;
// s: how long a page may still come after the clouds have gone on without it.
const LATE = 10;
const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

// True once the address is the one asked for (Next writes it as it shows the
// new page), false after `seconds`.
async function arrive({ pathname, search }: URL, seconds: number) {
  const until = performance.now() + seconds * 1000;
  while (performance.now() < until) {
    if (location.pathname === pathname && location.search === search) {
      // Its effects (scroll triggers among them) have run by the next frame.
      await frame();
      return true;
    }
    await frame();
  }
  return false;
}

// The page under the clouds: at its top, or at the place its address names
// (/architecture#plans), its scroll triggers measured where it now lies.
function settle({ hash }: URL) {
  jumpTo(0);
  ScrollTrigger.refresh();
  const id = decodeURIComponent(hash.slice(1));
  const anchor = id ? [...document.querySelectorAll(`#${CSS.escape(id)}`)].find(shown) : undefined;
  if (anchor) jumpTo(anchor.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(anchor).scrollMarginTop));
}

// The page shown: the focus moves to its title (or, the home page having
// none, to the page itself) and its name is announced.
function land(name: string, live: HTMLElement | null) {
  const main = [...document.querySelectorAll<HTMLElement>("main")].find(shown);
  const target = main?.querySelector<HTMLElement>("h1") ?? main;
  if (target) {
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  if (!live) return;
  // Emptied first, so the same name twice is announced twice.
  live.textContent = "";
  requestAnimationFrame(() => (live.textContent = name));
}

// The page asked for is the one shown (same path, same query): the clouds
// take it back to its top. Else the page changes under them; if it is not
// shown by the time they would uncover the screen they wait for it, and after
// TRANSITION.wait go on all the same (it settles whenever it comes).
export async function goTo({ overlay, live, url, reduced, push }: Go) {
  const name = PAGE_NAMES[url.pathname] ?? "";
  const samePage = url.pathname === location.pathname && url.search === location.search;
  const address = url.pathname + url.search + url.hash;
  let pushed = false;
  let arrival: Promise<boolean> = Promise.resolve(true);
  let inTime!: (ok: boolean) => void;
  const ready = new Promise<boolean>((resolve) => (inTime = resolve));

  // The screen is hidden (the menu closes under it): change the page.
  const covered = () => {
    document.dispatchEvent(new Event(PAGE_COVERED));
    jumpTo(0);
    if (samePage) return inTime(true);
    pushed = true;
    push(address);
    arrival = arrive(url, LATE);
    void arrival.then((ok) => {
      if (ok) settle(url);
      inTime(ok);
    });
    setTimeout(() => inTime(false), TRANSITION.wait * 1000);
  };

  try {
    await playTransition(overlay, reduced, covered, ready);
    void arrival.then((ok) => ok && land(name, live));
  } catch {
    clearTransition(overlay);
    if (!pushed && !samePage) push(address);
  }
}
