import type { CSSProperties } from "react";
import Image from "next/image";
import WhyDetails from "@/components/ui/WhyDetails";
import { WHY_SLIDES } from "@/lib/constants";
import { WHY_DETAIL, WHY_SLIDER } from "@/lib/why";

// Section 5 part 2 with reduced motion: the slides one under the other, each
// a big card with its details beside it (on an upright phone under it), all
// simply standing. Layout: styles/sections/why.css.
export default function WhyStack() {
  const { big, small } = WHY_SLIDER;
  const columns = {
    "--why-stack-cols": `${big.width * 100}vw ${WHY_DETAIL.width}`,
    "--why-stack-gap": `${small.gap * 100}vw`,
  } as CSSProperties;

  return (
    <div className="flex flex-col gap-16 bg-bone py-16 motion-safe:hidden">
      {WHY_SLIDES.map((slide, i) => (
        <div key={slide.image} className="why-stack-slide grid items-center justify-center" style={columns}>
          <div className="relative aspect-[864/1016] overflow-hidden" style={{ borderRadius: big.radius }}>
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(width < 48rem) and (orientation: portrait) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <WhyDetails index={i} />
        </div>
      ))}
    </div>
  );
}
