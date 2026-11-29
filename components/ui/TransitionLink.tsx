"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useTransitionGo } from "@/components/TransitionProvider";

// Every link of the site: Next's Link (prefetching on hover as ever), whose
// click to another page of the site goes through the page transition
// (TransitionProvider). Others (mail, phone, another site, the same page, a
// new tab) it leaves alone.
export default function TransitionLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const go = useTransitionGo();

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        go?.(event, href);
      }}
      {...props}
    />
  );
}
