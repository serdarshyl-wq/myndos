"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import WaveLink from "@/components/ui/WaveLink";
import { CONTACT, INSTAGRAM, SITE_PAGES, WHATSAPP_URL } from "@/lib/constants";
import { MENU } from "@/lib/menu";

// Where the circle grows from (the menu button's centre) and how far it must
// grow to cover the screen, in px.
export type MenuOrigin = { x: number; y: number; r: number };

const SMALL = "menu-small font-satoshi text-base leading-[1.2] font-medium focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian";

// The menu panel (lib/menu.ts): bone with obsidian text, under the header.
// The site's pages in the middle, the e-mail address and the WhatsApp number
// at the bottom left, Instagram at the bottom right. Reduced motion: it
// appears and goes at once.
export default function MenuPanel({
  open,
  origin,
  reduced,
  onClose,
}: {
  open: boolean;
  origin: MenuOrigin;
  reduced: boolean;
  onClose: () => void;
}) {
  const page = usePathname();
  const { email, phone } = CONTACT;
  const { open: grow, linksAfter, linkStagger, link, ease } = MENU;
  const circle = (r: number) => `circle(${r}px at ${origin.x}px ${origin.y}px)`;
  const time = (s: number) => (reduced ? 0 : s);

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open && (
          <m.div
            key="panel"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="menu-panel fixed inset-0 z-44 flex flex-col bg-bone px-8 pb-8 text-obsidian"
            initial={{ clipPath: circle(0) }}
            animate={{ clipPath: circle(origin.r) }}
            exit={{ clipPath: circle(0) }}
            transition={{ duration: time(grow), ease }}
          >
            <nav aria-label="Main" className="flex flex-1 items-center justify-center">
              <m.ul
                className="menu-links flex flex-col items-center gap-[1.2vw]"
                initial="hidden"
                animate="shown"
                exit="hidden"
                variants={{
                  shown: { transition: { delayChildren: time(linksAfter), staggerChildren: time(linkStagger) } },
                }}
              >
                {SITE_PAGES.map(({ label, href }) => (
                  // Each link rises out from under its own row (leading 1.2 keeps the
                  // descenders inside the link's own clip). Picking one leaves the
                  // menu to close under the page transition's clouds (Header);
                  // only this page under another query (/villas?villa=07) goes
                  // without them, and closes it at once.
                  <li
                    key={href}
                    className="overflow-hidden pb-[0.15em]"
                    onClick={() => {
                      if (href === page && location.search) onClose();
                    }}
                  >
                    <m.div
                      variants={{
                        hidden: { y: "110%" },
                        shown: { y: 0, transition: { duration: time(link), ease } },
                      }}
                    >
                      <WaveLink
                        href={href}
                        label={label}
                        className="menu-link font-satoshi text-[3.5vw] leading-[1.2] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian"
                      />
                    </m.div>
                  </li>
                ))}
              </m.ul>
            </nav>
            <div className="menu-contact flex items-end justify-between">
              <div className="flex flex-col items-start gap-4">
                <WaveLink href={`mailto:${email}`} label={email} className={SMALL} />
                <WaveLink href={WHATSAPP_URL} label={phone} external className={SMALL} />
              </div>
              <WaveLink href={INSTAGRAM.href} label={INSTAGRAM.label} external className={SMALL} />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
