import type { Metadata } from "next";
import VillasExplorer from "@/components/sections/VillasExplorer";
import VillasHead from "@/components/sections/VillasHead";
import FloorPlanCompact from "@/components/ui/FloorPlanCompact";

export const metadata: Metadata = { title: "Villas" };

// Villas (Availability): the head, the site plan (its plots on the first
// screen, the sea below), then the list of all villas. The detail panel comes in part 3.
export default function VillasPage() {
  return (
    <main className="bg-bone">
      <VillasExplorer head={<VillasHead />} plan={<FloorPlanCompact />} />
    </main>
  );
}
