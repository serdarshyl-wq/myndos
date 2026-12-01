import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import LocationRoutes from "@/components/sections/LocationRoutes";
import PageClosing from "@/components/sections/PageClosing";
import PageIntro from "@/components/sections/PageIntro";
import { LOCATION_IMAGE, LOCATION_TEXT, MYNDOS, VILLAGE } from "@/lib/location";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("location");

// Location: the opening (the harbour), Myndos under the village, getting
// here (the map and the distances), around the village, and the close.
export default function LocationPage() {
  return (
    <main className="bg-bone">
      <JsonLd page="location" />
      <PageIntro title="Location" text={LOCATION_TEXT.intro} image={LOCATION_IMAGE} />
      <FeatureBlocks blocks={[MYNDOS]} />
      <LocationRoutes />
      <FeatureBlocks blocks={[VILLAGE]} flip />
      <PageClosing text={LOCATION_TEXT.closing} />
    </main>
  );
}
