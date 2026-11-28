import type { Metadata } from "next";
import { preload } from "react-dom";
import SitePlan from "@/components/sections/SitePlan";
import VillasHead from "@/components/sections/VillasHead";
import { PLAN_IMAGE } from "@/lib/sitePlanView";

export const metadata: Metadata = { title: "Villas" };

// Villas (Availability): the head and the site plan share the first screen.
// Filters and cards (part 2) and the detail panel (part 3) follow.
export default function VillasPage() {
  // The site plan render is the page's largest picture: fetch it first.
  preload(PLAN_IMAGE.fallback, {
    as: "image",
    type: "image/avif",
    imageSrcSet: PLAN_IMAGE.avif,
    imageSizes: "100vw",
    fetchPriority: "high",
  });

  return (
    <main className="bg-bone">
      <div className="flex flex-col md:h-svh">
        <VillasHead />
        <SitePlan className="aspect-video md:aspect-auto md:max-h-[56.25vw] md:min-h-0 md:flex-1" />
      </div>
    </main>
  );
}
