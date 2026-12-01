import type { Ref } from "react";
import { preload } from "react-dom";
import { HERO_ALT } from "@/lib/constants";
import { HERO_PICTURES, HERO_TABLET, HERO_WIDE, heroPhone, heroTall, heroWide } from "@/lib/heroPicture";

// The home page's opening photograph, by the screen's shape (lib/heroPicture.ts).
export default function HeroPicture({ ref }: { ref: Ref<HTMLImageElement> }) {
  // Each screen preloads only its own photograph.
  for (const [props, media] of HERO_PICTURES) {
    preload(props.src, {
      as: "image",
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: "high",
      media,
    });
  }

  return (
    <picture>
      <source media={HERO_WIDE} srcSet={heroWide.srcSet} sizes={heroWide.sizes} />
      <source media={HERO_TABLET} srcSet={heroTall.srcSet} sizes={heroTall.sizes} />
      <img ref={ref} {...heroPhone} alt={HERO_ALT} className="object-cover object-top" />
    </picture>
  );
}
