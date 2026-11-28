import type { CSSProperties } from "react";
import Image from "next/image";
import WhyCaption from "@/components/ui/WhyCaption";
import WhyDetails from "@/components/ui/WhyDetails";
import WhyStage from "@/components/ui/WhyStage";
import { WHY_CARD, WHY_HARBOUR, WHY_WINDOW } from "@/lib/why";

// Section 5 part 2: a square window on the harbour opens to the full screen,
// with a caption, then closes in to a card with the details beside it.
export default function WhyHarbour() {
  const { side, radius } = WHY_WINDOW;
  const shape = {
    "--why-side": side,
    "--why-radius": `${radius}px`,
    "--why-card-x": WHY_CARD.x,
    "--why-card-y": WHY_CARD.y,
    "--why-card-radius": `${WHY_CARD.radius}px`,
  } as CSSProperties;

  return (
    <WhyStage className="relative h-svh overflow-hidden bg-bone">
      <div data-why="window" className="absolute inset-0 z-10" style={shape}>
        <Image src={WHY_HARBOUR.src} alt={WHY_HARBOUR.alt} fill unoptimized sizes="100vw" className="object-cover" />
      </div>
      <WhyCaption />
      <WhyDetails />
    </WhyStage>
  );
}
