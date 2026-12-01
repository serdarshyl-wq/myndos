import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import About from "@/components/sections/About";
import FinalCta from "@/components/sections/FinalCta";
import IntroHero from "@/components/sections/IntroHero";
import Surroundings from "@/components/sections/Surroundings";
import TourSection from "@/components/sections/TourSection";
import Why from "@/components/sections/Why";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home");

export default function Home() {
  return (
    <main>
      <JsonLd page="home" />
      <IntroHero />
      <About />
      <TourSection />
      <Surroundings />
      <Why />
      <FinalCta />
    </main>
  );
}
