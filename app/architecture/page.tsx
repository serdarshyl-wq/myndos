import type { Metadata } from "next";
import ArchitectureClosing from "@/components/sections/ArchitectureClosing";
import ArchitectureInside from "@/components/sections/ArchitectureInside";
import ArchitectureIntro from "@/components/sections/ArchitectureIntro";
import ArchitectureLight from "@/components/sections/ArchitectureLight";
import ArchitectureMaterials from "@/components/sections/ArchitectureMaterials";
import ArchitecturePrinciples from "@/components/sections/ArchitecturePrinciples";
import FloorPlans from "@/components/sections/FloorPlans";
import { ARCHITECTURE_IMAGE } from "@/lib/architecture";

const title = "Architecture · Myndos Villas";
const description =
  "Stone, lime plaster and travertine on a terraced hillside above Gümüşlük. Floor plans, materials and orientation of the 24 Myndos villas.";

// The shared image is the opening photograph, at its full size.
export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: ARCHITECTURE_IMAGE.src, width: 2752, height: 1536, alt: ARCHITECTURE_IMAGE.alt }],
  },
};

// Architecture: the opening, the three principles and the materials they are
// made of, the floor plans, light and orientation, the rooms inside, and the
// close.
export default function ArchitecturePage() {
  return (
    <main className="bg-bone">
      <ArchitectureIntro />
      <ArchitecturePrinciples />
      <ArchitectureMaterials />
      <FloorPlans />
      <ArchitectureLight />
      <ArchitectureInside />
      <ArchitectureClosing />
    </main>
  );
}
