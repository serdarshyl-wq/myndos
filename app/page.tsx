import About from "@/components/sections/About";
import IntroHero from "@/components/sections/IntroHero";
import TourSection from "@/components/sections/TourSection";

export default function Home() {
  return (
    <main>
      <IntroHero />
      <About />
      <TourSection />
    </main>
  );
}
