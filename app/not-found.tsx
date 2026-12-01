import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import WaveLink from "@/components/ui/WaveLink";

// Same as an inner page's closing links (components/sections/PageClosing.tsx).
const LINK =
  "font-satoshi text-lg leading-none font-semibold tracking-[0.2em] text-obsidian uppercase focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian";

export const metadata: Metadata = { title: "Page not found" };

// An address that is not one of the site's pages: an inner page's opening,
// and the way back to the home page. A screen tall at least, so the footer
// comes in with the scroll as on every other page.
export default function NotFound() {
  return (
    <main className="min-h-svh bg-bone">
      <PageIntro title="Page not found" text="This page is not part of Myndos Villas." />
      <div className="px-8 pt-12 pb-40">
        <WaveLink href="/" label="Back to the home page" className={LINK} />
      </div>
    </main>
  );
}
