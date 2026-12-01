import type { Ref } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
// Art direction by the screen's shape: the portrait photograph on an upright
// screen in the mobile layout (a phone or tablet held upright), the landscape
// one on any screen on its side and in the desktop layout (lib/constants.ts:
// MOBILE, from 1200 px).
const TALL = "(orientation: portrait) and (width < 75rem)";
const WIDE = "(orientation: landscape), (width >= 75rem)";

const common = {
  alt: "Stone villa with an infinity pool on an olive-covered hillside above the sea at sunset",
  fill: true,
  preload: true,
  fetchPriority: "high",
} as const;

// The box is 110% of the screen tall: covered, the 2752 x 1536 photo shows
// at least 197vh wide.
const wide = getImageProps({ ...common, src: "/images/hero.webp", sizes: "max(100vw, 197vh)" }).props;
// Portrait screens cover by height: the box is 110% of the screen tall and the
// photo 1536 x 2752, so it shows 61vh wide.
const tall = getImageProps({
  ...common,
  src: "/images/hero-mobile.webp",
  sizes: "max(100vw, 61vh)",
}).props;

export default function HeroPicture({ ref }: { ref: Ref<HTMLImageElement> }) {
  // Each screen preloads only its own photograph.
  for (const [props, media] of [[wide, WIDE], [tall, TALL]] as const) {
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
      <source media={WIDE} srcSet={wide.srcSet} sizes={wide.sizes} />
      <img ref={ref} {...tall} alt={common.alt} className="object-cover object-top" />
    </picture>
  );
}
