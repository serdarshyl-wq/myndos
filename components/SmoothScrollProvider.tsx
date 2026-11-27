"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();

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
    // Lag smoothing would let scrubbed animations fall behind the scroll position.
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      registerLenis(null);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return children;
}
