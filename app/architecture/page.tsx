import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ArchitectureInside from "@/components/sections/ArchitectureInside";
import ArchitectureLight from "@/components/sections/ArchitectureLight";
import ArchitectureMaterials from "@/components/sections/ArchitectureMaterials";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import FloorPlans from "@/components/sections/FloorPlans";
import PageClosing from "@/components/sections/PageClosing";
import PageIntro from "@/components/sections/PageIntro";
import { ARCHITECTURE_IMAGE, ARCHITECTURE_TEXT, PRINCIPLES } from "@/lib/architecture";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("architecture");

// Architecture: the opening, the three principles and the materials they are
// made of, the floor plans, light and orientation, the rooms inside, and the
// close.
export default function ArchitecturePage() {
  return (
    <main className="bg-bone">
      <JsonLd page="architecture" />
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
