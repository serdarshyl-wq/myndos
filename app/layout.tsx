import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ImageQueue from "@/components/ImageQueue";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import PageTransition from "@/components/PageTransition";
import { satoshi, zodiak } from "@/lib/fonts";
import { IMAGE_FALLBACK_SCRIPT } from "@/lib/imageQueue";
import { INTRO_SKIP_SCRIPT } from "@/lib/intro";
import { PAGES, SITE_NAME, SITE_URL, TITLE_TEMPLATE } from "@/lib/seo";
import { TOUR_MODE_SCRIPT } from "@/lib/tourMode";
import "./globals.css";

// The site's defaults (each page gives its own: lib/seo.ts). Addresses are
// given in full on the live site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: PAGES.home.title, template: TITLE_TEMPLATE },
  description: PAGES.home.description,
  openGraph: { siteName: SITE_NAME, locale: "en", type: "website" },
  twitter: { card: "summary_large_image" },
};

// The browser's own colour around the page (a phone's address bar): bone.
export const viewport: Viewport = { themeColor: "#EDE6D6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The head scripts set data-intro and data-tour-mode before hydration;
    // the last one lets the browser load the pictures if the queue never runs.
    <html
      lang="en"
      className={`${satoshi.variable} ${zodiak.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SKIP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: TOUR_MODE_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: IMAGE_FALLBACK_SCRIPT }} />
        <noscript>
          <style>
            {"[data-intro-root]{display:none}[data-header-logo],[data-fog-hold]{visibility:visible!important}header{transform:none!important}[data-enter]{transform:none!important}[data-story=part2]{position:relative!important;height:40vw}[data-story=slot] img{display:block!important}"}
          </style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">
        <ImageQueue />
        <SmoothScrollProvider>
          <PageTransition>
            <Header />
            {children}
            <Footer />
          </PageTransition>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
