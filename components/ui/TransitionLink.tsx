"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageNavigate } from "@/components/PageTransition";

// Every link of the site: Next's Link (prefetching as ever). Next decides
// what it navigates itself (not a new tab, a modified click, a download or
// another site) and asks first (onNavigate); those go through the page
// transition (PageTransition) instead. A place on this page (#plans) or this
// page under another query (/villas?villa=07 -> /villas) stays Next's own.
export default function TransitionLink({ href, onNavigate, ...props }: ComponentProps<typeof Link> & { href: string }) {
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
      {...props}
    />
  );
}
