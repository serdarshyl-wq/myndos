import type { RefObject } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HEADER } from "@/lib/header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// While a closing section with a "Book a viewing" of its own ([data-own-cta]:
// the home page's final CTA, the Architecture page's close, any page's) is on
// the screen, the header's button slides up out of sight; once the scroll
// leaves it in either direction it slides back down. A section that marks
// its own link ([data-own-cta-link], the Architecture close) counts while
// that link is on the screen at all: the two buttons are never seen
// together. One that does not counts, if at least half a screen tall, from
// its top reaching the middle of the screen until its bottom does (as the
// final CTA always did); if shorter, while it is wholly on the screen. The
// header stays across pages: it finds the sections again on every page.
// Reduced motion: it simply goes and comes back.
export function useHeaderCta(header: RefObject<HTMLElement | null>, reduced: boolean) {
  const page = usePathname();

  useGSAP(
    () => {
      const button = header.current?.querySelector<HTMLElement>("[data-header-cta]");
      // Next keeps the pages left behind in the document, hidden (no offset
      // parent): only the page shown counts.
      const sections = gsap.utils
        .toArray<HTMLElement>("[data-own-cta]")
        .filter((section) => section.offsetParent !== null);
      if (!button || !sections.length) return;
      const duration = reduced ? 0 : HEADER.ctaSlide;
      // Out of sight it is also hidden, so it takes no focus.
      const slide = (out: boolean) => {
        if (!out) gsap.set(button, { visibility: "visible" });
        gsap.to(button, {
          y: out ? -(button.offsetTop + button.offsetHeight) : 0,
          duration,
          ease: HEADER.ease,
          overwrite: true,
          onComplete: () => {
            if (out) gsap.set(button, { visibility: "hidden" });
          },
        });
      };

      const showing = new Set<HTMLElement>();
      for (const section of sections) {
        const link = section.querySelector<HTMLElement>("[data-own-cta-link]");
        const tall = () => section.offsetHeight >= innerHeight / 2;
        const [start, end] = link
          ? ["top bottom", "bottom top"]
          : [() => (tall() ? "top center" : "bottom bottom"), () => (tall() ? "bottom center" : "top top")];
        ScrollTrigger.create({
          trigger: link ?? section,
          start,
          end,
          // Created before the pins above that section; measured after them.
          refreshPriority: -1,
          onToggle: (self) => {
            const was = showing.size > 0;
            if (self.isActive) showing.add(section);
            else showing.delete(section);
            if (showing.size > 0 !== was) slide(showing.size > 0);
          },
        });
      }
    },
    { dependencies: [reduced, page], revertOnUpdate: true },
  );
}
