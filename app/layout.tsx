import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ImageQueue from "@/components/ImageQueue";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import PageTransition from "@/components/PageTransition";
import { satoshi, zodiak } from "@/lib/fonts";
import { HOME_TITLE, SHARE_IMAGE, SITE_URL, pageTitle } from "@/lib/constants";
import { FOOTER } from "@/lib/footer";
import { IMAGE_FALLBACK_SCRIPT } from "@/lib/imageQueue";
import { INTRO_SKIP_SCRIPT } from "@/lib/intro";
import { TOUR_MODE_SCRIPT } from "@/lib/tourMode";
import "./globals.css";

// Every page's title reads "Myndos — <page>" (lib/constants.ts); the home
// page's says what the site is. Shared images are addressed on the live site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: pageTitle("%s") },
  description: FOOTER.text,
  openGraph: { title: HOME_TITLE, description: FOOTER.text, type: "website", images: [SHARE_IMAGE] },
};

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
