"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageNavigate } from "@/components/PageTransition";

// The photograph the linked page opens on, fetched ahead (lib/pagePictures.ts,
// a module of its own, loaded the first time it is needed).
const preload = (href: string) => {
  void import("@/lib/pagePictures").then(({ preloadPagePicture }) => preloadPagePicture(href));
};

// Every link of the site: Next's Link (prefetching as ever). Next decides
// what it navigates itself (not a new tab, a modified click, a download or
// another site) and asks first (onNavigate); those go through the page
// transition (PageTransition) instead. A place on this page (#plans) or this
// page under another query (/villas?villa=07 -> /villas) stays Next's own.
// Pointed at or touched, it fetches the linked page's opening photograph.
export default function TransitionLink({
  href,
  onNavigate,
  onPointerEnter,
  onTouchStart,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const navigate = usePageNavigate();

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        onNavigate?.(event);
        if (!navigate) return;
        const url = new URL(href, location.href);
        if (url.pathname === location.pathname && (url.hash !== "" || url.search !== location.search)) return;
        event.preventDefault();
        navigate(href);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        preload(href);
      }}
      onTouchStart={(event) => {
        onTouchStart?.(event);
        preload(href);
      }}
      {...props}
    />
  );
}
