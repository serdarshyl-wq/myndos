import type { Metadata } from "next";
import { SHARE_IMAGE, pageTitle } from "@/lib/constants";
import BuyingCosts from "@/components/sections/BuyingCosts";
import BuyingNote from "@/components/sections/BuyingNote";
import BuyingProcess from "@/components/sections/BuyingProcess";
import BuyingResidency from "@/components/sections/BuyingResidency";
import PageClosing from "@/components/sections/PageClosing";
import PageIntro from "@/components/sections/PageIntro";
import { BUYING_TEXT } from "@/lib/buying";

const name = "Buying in Turkey";
const title = pageTitle(name);
const description =
  "How foreign buyers purchase property in Turkey: the process, costs, residency and citizenship thresholds, as of November 2026.";

export const metadata: Metadata = {
  title: name,
  description,
  openGraph: { title, description, type: "website", images: [SHARE_IMAGE] },
};

// Buying in Turkey, a page to read: the opening (no photograph), the six
// steps of a purchase, the costs, residency and citizenship, the caveat, and
// the close.
export default function BuyingPage() {
  return (
    <main className="bg-bone">
      <PageIntro title="Buying in Turkey" text={BUYING_TEXT.intro} />
      <BuyingProcess />
      <BuyingCosts />
      <BuyingResidency />
      <BuyingNote />
      <PageClosing text={BUYING_TEXT.closing} />
    </main>
  );
}
