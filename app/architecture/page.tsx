import type { Metadata } from "next";
import ArchitectureIntro from "@/components/sections/ArchitectureIntro";
import ArchitecturePrinciples from "@/components/sections/ArchitecturePrinciples";
import FloorPlans from "@/components/sections/FloorPlans";

export const metadata: Metadata = { title: "Architecture" };

// Architecture: the opening, the three principles, the floor plans. The
// materials and the light come next (part 2).
export default function ArchitecturePage() {
  return (
    <main className="bg-bone">
      <ArchitectureIntro />
      <ArchitecturePrinciples />
      <FloorPlans />
    </main>
  );
}
