import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import VillasExplorer from "@/components/sections/VillasExplorer";
import VillasHead from "@/components/sections/VillasHead";
import FloorPlanCompact from "@/components/ui/FloorPlanCompact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("villas");

// Villas (Availability): the head, the site plan (its plots on the first
// screen, the sea below), then the list of all villas. The detail panel comes in part 3.
export default function VillasPage() {
  return (
    <main className="bg-bone">
      <JsonLd page="villas" />
      <VillasExplorer head={<VillasHead />} plan={<FloorPlanCompact />} />
    </main>
  );
}
