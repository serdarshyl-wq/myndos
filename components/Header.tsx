"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import MenuButton from "@/components/ui/MenuButton";
import MenuPanel, { type MenuOrigin } from "@/components/ui/MenuPanel";
import PillButton from "@/components/ui/PillButton";
import TransitionLink from "@/components/ui/TransitionLink";
import { useHeaderCta } from "@/hooks/useHeaderCta";
import { useHeaderEnter } from "@/hooks/useHeaderEnter";
import { useMenuOpen } from "@/hooks/useMenuOpen";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CONTACT_HREF, LOGO_TEXT } from "@/lib/constants";
import { HEADER } from "@/lib/header";
import { PAGE_COVERED } from "@/lib/transition";

// The site header (lib/header.ts). Bone, set in difference against whatever
// passes under it, so it reads on photographs and on bone alike. On the home
// page it waits above the screen until the first scroll (useHeaderEnter);
// with reduced motion it stands from the start. Over a closing section with a
// "Book a viewing" of its own, on any page, its button steps aside
// (useHeaderCta). Its menu button opens the menu panel, which
// lies under the header (MenuPanel, useMenuOpen). A link to another page
// leaves it open under the page transition's clouds; it closes there, at
// once (the panel is made anew, so it plays no closing), once they cover the
// screen (or the page changes, back and forward too).
export default function Header() {
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLElement | null>(null);
  const page = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPage, setMenuPage] = useState(page);
  const [covers, setCovers] = useState(0);
  const [origin, setOrigin] = useState<MenuOrigin>({ x: 0, y: 0, r: 0 });
  const reduced = useReducedMotion();
  // Another page (through a link, or back and forward): the menu is closed.
  if (menuPage !== page) {
    setMenuPage(page);
    setOpen(false);
  }
  useHeaderEnter(header, reduced);
  useHeaderCta(header, reduced);

  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const covered = () => {
      setOpen(false);
      setCovers((n) => n + 1);
    };
    document.addEventListener(PAGE_COVERED, covered);
    return () => document.removeEventListener(PAGE_COVERED, covered);
  }, []);
  useMenuOpen(open, close, menuButton);

  // The circle grows from the button's centre far enough to reach the
  // furthest corner of the screen.
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    menuButton.current = button;
    if (!open) {
      const { left, top, width, height } = button.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;
      setOrigin({ x, y, r: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) });
    }
    setOpen(!open);
  };

  return (
    <>
      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-45 grid grid-cols-[1fr_auto_1fr] items-center px-8 py-6 text-bone mix-blend-difference motion-safe:[transform:translateY(-100%)]"
      >
        <TransitionLink
          href="/"
          aria-label="Myndos Villas, home"
          data-header-logo
          className="justify-self-start font-satoshi leading-none font-medium motion-safe:invisible"
          style={{ fontSize: `${HEADER.logoSize}rem` }}
        >
          {LOGO_TEXT}
        </TransitionLink>
        <MenuButton open={open} onToggle={toggle} />
        <PillButton
          label={HEADER.cta}
          href={CONTACT_HREF}
          hover="clear"
          attrs={{ "data-header-cta": "" }}
          className="relative justify-self-end"
        />
      </header>
      <MenuPanel key={`${page}:${covers}`} open={open} origin={origin} reduced={reduced} onClose={close} />
    </>
  );
}
