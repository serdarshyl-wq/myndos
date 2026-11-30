"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import TransitionFog from "@/components/ui/TransitionFog";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { goTo } from "@/lib/pageTransition";
import { clearTransition } from "@/lib/playTransition";
import { PAGE_NAMES, TRANSITION } from "@/lib/transition";

type Navigate = (href: string) => void;

const NavigateContext = createContext<Navigate | null>(null);

// What a link of the site calls instead of Next's own navigation
// (TransitionLink).
export const usePageNavigate = () => useContext(NavigateContext);

// ms: a transition still running this long after it started is stuck.
const STUCK = (TRANSITION.duration + TRANSITION.wait + 2) * 1000;

// The page transition (lib/transition.ts, lib/pageTransition.ts) around the
// whole site: header, page and footer. It owns the overlay (TransitionFog)
// and one transition at a time: a link followed while one plays does nothing,
// unless that one has outlived any transition, when it is put away. The
// clouds' pictures are fetched a moment after the page has loaded, when it is
// idle (TRANSITION.fetchAfter); with reduced motion, never.
export default function PageTransition({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLParagraphElement>(null);
  const started = useRef<number | null>(null);
  const [name, setName] = useState("");
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();
  const router = useRouter();

  useEffect(() => {
    if (reduced) return;
    let idle = 0;
    let timer = 0;
    const fetchClouds = () => {
      timer = window.setTimeout(() => {
        // Safari has no requestIdleCallback: straight away instead.
        if (typeof window.requestIdleCallback === "function") idle = requestIdleCallback(() => setLoaded(true));
        else setLoaded(true);
      }, TRANSITION.fetchAfter * 1000);
    };
    if (document.readyState === "complete") fetchClouds();
    else addEventListener("load", fetchClouds, { once: true });
    return () => {
      removeEventListener("load", fetchClouds);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, [reduced]);

  const navigate: Navigate = (href) => {
    const el = overlay.current;
    if (!el) return router.push(href);
    if (started.current !== null) {
      if (performance.now() - started.current < STUCK) return;
      clearTransition(el);
    }
    const url = new URL(href, location.href);
    const run = performance.now();
    started.current = run;
    flushSync(() => {
      setName(PAGE_NAMES[url.pathname] ?? "");
      // Followed before the clouds were fetched: they come now.
      if (!reduced) setLoaded(true);
    });
    const push = (address: string) => router.push(address, { scroll: false });
    void goTo({ overlay: el, live: live.current, url, reduced, push }).finally(() => {
      // A stuck one put away and ending late leaves the new one alone.
      if (started.current === run) started.current = null;
    });
  };

  return (
    <NavigateContext value={navigate}>
      {children}
      <TransitionFog root={overlay} name={name} loaded={loaded} />
      <p ref={live} aria-live="polite" className="sr-only" />
    </NavigateContext>
  );
}
