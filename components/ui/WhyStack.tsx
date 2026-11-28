import Image from "next/image";
import WhyDetails from "@/components/ui/WhyDetails";
import { WHY_SLIDES } from "@/lib/constants";
import { WHY_DETAIL, WHY_SLIDER } from "@/lib/why";

// Section 5 part 2 with reduced motion: the slides one under the other, each
// a big card with its details beside it, all simply standing.
export default function WhyStack() {
  const { big, small } = WHY_SLIDER;

  return (
    <div className="flex flex-col gap-16 bg-bone py-16 motion-safe:hidden">
      {WHY_SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          className="grid items-center justify-center"
          style={{
            gridTemplateColumns: `${big.width * 100}vw ${WHY_DETAIL.width}`,
            columnGap: `${small.gap * 100}vw`,
          }}
        >
          <div className="relative aspect-[864/1016] overflow-hidden" style={{ borderRadius: big.radius }}>
            <Image src={slide.image} alt={slide.alt} fill unoptimized sizes="45vw" className="object-cover" />
          </div>
          <WhyDetails index={i} />
        </div>
      ))}
    </div>
  );
}
