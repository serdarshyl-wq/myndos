"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { INTRO_LAG } from "@/lib/constants";
import { isScrollLocked, registerLenis } from "@/lib/scroll";
import { settingUp } from "@/lib/setupQueue";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  // The header and the footer stay from page to page, and their scroll
  // triggers are measured on the page they were made on: on another page the
  // footer's title would wait for the old point (from the long home page it
  // never rises). Whenever the page's height changes (another page shown,
  // the one before hidden, its pins taken down), measure them all again,
  // once the change has settled (next frame).
  useEffect(() => {
    // No refresh on the window's load (one long task in the middle of the
    // intro): the sections' pins measure the page as they are set up
    // (lib/setupQueue), and this observer catches what changes later.
    // The browser bar sliding in and out is not a resize to measure for.
    ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,resize", ignoreMobileResize: true });
    let height = document.body.scrollHeight;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Sections still setting up: their pins have the page measured.
        if (settingUp() || document.body.scrollHeight === height) return;
        ScrollTrigger.refresh();
        height = document.body.scrollHeight;
      });
    });
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    // Every load starts at the top; ScrollTrigger must not restore either.
    ScrollTrigger.clearScrollMemory("manual");
    if (reducedMotion) return;

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    registerLenis(lenis);

    // One RAF loop: GSAP's ticker drives Lenis (ticker time is in seconds).
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    // Lag smoothing would let scrubbed animations fall behind the scroll
    // position: off. While the intro holds the scroll it is on, so a long frame
    // pauses the intro instead of making it skip ahead (unlockScroll turns it off).
    if (isScrollLocked()) gsap.ticker.lagSmoothing(...INTRO_LAG);
    else gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      registerLenis(null);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return children;
}
