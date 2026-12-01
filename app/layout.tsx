import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ViewportBadge from "@/components/ui/ViewportBadge";
import Header from "@/components/Header";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import PageTransition from "@/components/PageTransition";
import { satoshi, zodiak } from "@/lib/fonts";
import { HOME_TITLE, SHARE_IMAGE, pageTitle } from "@/lib/constants";
import { FOOTER } from "@/lib/footer";
import { INTRO_SKIP_SCRIPT } from "@/lib/intro";
import { TOUR_MODE_SCRIPT } from "@/lib/tourMode";
import "./globals.css";

// Every page's title reads "Myndos — <page>" (lib/constants.ts); the home
// page's says what the site is.
export const metadata: Metadata = {
  title: { default: HOME_TITLE, template: pageTitle("%s") },
  description: FOOTER.text,
  openGraph: { title: HOME_TITLE, description: FOOTER.text, type: "website", images: [SHARE_IMAGE] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The head scripts set data-intro and data-tour-mode before hydration.
    <html
      lang="en"
      className={`${satoshi.variable} ${zodiak.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SKIP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: TOUR_MODE_SCRIPT }} />
        <noscript>
          <style>
            {"[data-intro-root]{display:none}[data-hero-logo],[data-header-logo],[data-fog-hold]{visibility:visible!important}header{transform:none!important}[data-enter]{transform:none!important}[data-story=part2]{position:relative!important;height:40vw}[data-story=slot] img{display:block!important}"}
          </style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          <PageTransition>
            <Header />
            {children}
            <Footer />
          </PageTransition>
        </SmoothScrollProvider>
        {/* TEMPORARY: screen size and kind, for testing on devices. */}
        <ViewportBadge />
      </body>
    </html>
  );
}
