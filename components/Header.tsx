"use client";

import { useRef } from "react";
import Link from "next/link";
import MenuButton from "@/components/ui/MenuButton";
import PillButton from "@/components/ui/PillButton";
import { useHeaderCta } from "@/hooks/useHeaderCta";
import { useHeaderEnter } from "@/hooks/useHeaderEnter";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LOGO_TEXT, WHATSAPP_URL } from "@/lib/constants";
import { HEADER } from "@/lib/header";

// The site header (lib/header.ts). Bone, set in difference against whatever
// passes under it, so it reads on photographs and on bone alike. On the home
// page it waits above the screen until the first scroll (useHeaderEnter);
// with reduced motion it stands from the start. Over the final CTA its button
// steps aside (useHeaderCta).
export default function Header() {
  const header = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useHeaderEnter(header, reduced);
  useHeaderCta(header, reduced);

  return (
    <header
      ref={header}
      className="fixed inset-x-0 top-0 z-45 grid grid-cols-[1fr_auto_1fr] items-center px-8 py-6 text-bone mix-blend-difference motion-safe:[transform:translateY(-100%)]"
    >
      <Link
        href="/"
        aria-label="Myndos Villas, home"
        data-header-logo
        className="justify-self-start font-satoshi leading-none font-medium motion-safe:invisible"
        style={{ fontSize: `${HEADER.logoSize}rem` }}
      >
        {LOGO_TEXT}
      </Link>
      <MenuButton />
      <PillButton label={HEADER.cta} href={WHATSAPP_URL} hover="clear" attrs={{ "data-header-cta": "" }} className="relative justify-self-end" />
    </header>
  );
}
