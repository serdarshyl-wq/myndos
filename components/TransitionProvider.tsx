"use client";

import { createContext, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TransitionFog from "@/components/ui/TransitionFog";
import { usePageTransition } from "@/hooks/usePageTransition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { jumpTo } from "@/lib/scroll";
import { PAGE_NAMES, TRANSITION } from "@/lib/transition";

type Go = (event: MouseEvent<HTMLAnchorElement>, href: string) => void;

const TransitionContext = createContext<Go | null>(null);

// What a link of the site calls on a click (TransitionLink).
export const useTransitionGo = () => useContext(TransitionContext);

// Next keeps the pages left behind in the document, hidden: only what is
// shown counts.
const shown = (el: Element) => el.getClientRects().length > 0;

// The new page under the fog: at its top, or at the place its address names
// (/architecture#plans), its scroll triggers measured where it now lies.
function settle({ hash }: URL) {
  jumpTo(0);
  ScrollTrigger.refresh();
  const id = decodeURIComponent(hash.slice(1));
  const anchor = id ? [...document.querySelectorAll(`#${CSS.escape(id)}`)].find(shown) : undefined;
  if (anchor) jumpTo(anchor.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(anchor).scrollMarginTop));
}

// The new page shown: the focus moves to its title (or, the home page having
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

// The page transition (lib/transition.ts) around the whole site: header,
// page and footer. A click on a link to another page of the site
// (TransitionLink) brings the fog up; once it covers the screen the page
// changes, at its top; once the new page is shown (its path changes) and the
// name is up, the fog leaves. A page not shown within TRANSITION.wait: the fog
// opens all the same, and the page settles whenever it comes. A click while
// it plays does nothing. Anything else (another site, mail, a new tab, the
// same page, back and forward) goes as it always did. The fog's pictures are
// fetched once the page is idle after loading; with reduced motion, never.
export default function TransitionProvider({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLParagraphElement>(null);
  const busy = useRef(false);
  const target = useRef<URL | null>(null);
  const arrived = useRef<(() => void) | null>(null);
  const [name, setName] = useState("");
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();
  const fog = usePageTransition(root, reduced);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;
    let idle = 0;
    let timer = 0;
    const fetchFog = () => {
      // Safari has no requestIdleCallback: a second after loading instead.
      if (typeof window.requestIdleCallback === "function") idle = requestIdleCallback(() => setLoaded(true));
      else timer = window.setTimeout(() => setLoaded(true), 1000);
    };
    if (document.readyState === "complete") fetchFog();
    else addEventListener("load", fetchFog, { once: true });
    return () => {
      removeEventListener("load", fetchFog);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, [reduced]);

  useEffect(() => {
    const url = target.current;
    if (url?.pathname !== pathname) return;
    target.current = null;
    settle(url);
    if (arrived.current) arrived.current();
    else land(PAGE_NAMES[url.pathname] ?? "", live.current);
  }, [pathname]);

  const run = async (url: URL) => {
    busy.current = true;
    target.current = url;
    const pageName = PAGE_NAMES[url.pathname] ?? "";
    flushSync(() => setName(pageName));
    let show!: (ok: boolean) => void;
    const showing = new Promise<boolean>((resolve) => (show = resolve));
    arrived.current = () => show(true);
    const covering = fog.cover(() => {
      jumpTo(0);
      router.push(url.pathname + url.search + url.hash, { scroll: false });
      setTimeout(() => show(false), TRANSITION.wait * 1000);
    });
    const [ok] = await Promise.all([showing, covering]);
    arrived.current = null;
    await fog.reveal();
    busy.current = false;
    if (ok) land(pageName, live.current);
  };

  const go: Go = (event, href) => {
    const link = event.currentTarget;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    if (link.target && link.target !== "_self") return;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    event.preventDefault();
    if (!busy.current) run(url);
  };

  return (
    <TransitionContext value={go}>
      {children}
      <TransitionFog root={root} name={name} loaded={loaded} />
      <p ref={live} aria-live="polite" className="sr-only" />
    </TransitionContext>
  );
}
