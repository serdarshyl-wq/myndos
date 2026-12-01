import type { Metadata } from "next";
import { pageTitle } from "@/lib/constants";
import ArchitectureInside from "@/components/sections/ArchitectureInside";
import ArchitectureLight from "@/components/sections/ArchitectureLight";
import ArchitectureMaterials from "@/components/sections/ArchitectureMaterials";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import FloorPlans from "@/components/sections/FloorPlans";
import PageClosing from "@/components/sections/PageClosing";
import PageIntro from "@/components/sections/PageIntro";
import { ARCHITECTURE_IMAGE, ARCHITECTURE_TEXT, PRINCIPLES } from "@/lib/architecture";

const name = "Architecture";
const title = pageTitle(name);
const description =
  "Stone, lime plaster and travertine on a terraced hillside above Gümüşlük. Floor plans, materials and orientation of the 24 Myndos villas.";

// The shared image is the opening photograph, at its full size.
export const metadata: Metadata = {
  title: name,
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
      <PageIntro title="Architecture" text={ARCHITECTURE_TEXT.intro} image={ARCHITECTURE_IMAGE} />
      {/* TODO: copy (the principles' heading, for screen readers only) */}
      <FeatureBlocks blocks={PRINCIPLES} label="Principles" />
      <ArchitectureMaterials />
      <FloorPlans />
      <ArchitectureLight />
      <ArchitectureInside />
      <PageClosing text={ARCHITECTURE_TEXT.closing} />
    </main>
  );
}
