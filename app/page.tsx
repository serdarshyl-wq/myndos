import About from "@/components/sections/About";
import IntroHero from "@/components/sections/IntroHero";
import Surroundings from "@/components/sections/Surroundings";
import TourSection from "@/components/sections/TourSection";
import Why from "@/components/sections/Why";

export default function Home() {
  return (
    <main>
      <IntroHero />
      <About />
      <TourSection />
      <Surroundings />
      <Why />
    </main>
  );
}
