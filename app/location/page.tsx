import type { Metadata } from "next";
import { pageTitle } from "@/lib/constants";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import LocationRoutes from "@/components/sections/LocationRoutes";
import PageClosing from "@/components/sections/PageClosing";
import PageIntro from "@/components/sections/PageIntro";
import { LOCATION_IMAGE, LOCATION_TEXT, MYNDOS, VILLAGE } from "@/lib/location";

const name = "Location";
const title = pageTitle(name);
const description =
  "Above Gümüşlük, on the ancient city of Myndos at the western tip of the Bodrum Peninsula. About an hour from Milas–Bodrum Airport.";

// The shared image is the opening photograph, at its full size.
export const metadata: Metadata = {
  title: name,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: LOCATION_IMAGE.src, width: 2752, height: 1536, alt: LOCATION_IMAGE.alt }],
  },
};

// Location: the opening (the harbour), Myndos under the village, getting
// here (the map and the distances), around the village, and the close.
export default function LocationPage() {
  return (
    <main className="bg-bone">
      <PageIntro title="Location" text={LOCATION_TEXT.intro} image={LOCATION_IMAGE} />
      <FeatureBlocks blocks={[MYNDOS]} />
      <LocationRoutes />
      <FeatureBlocks blocks={[VILLAGE]} flip />
      <PageClosing text={LOCATION_TEXT.closing} />
    </main>
  );
}
