import type { Ref } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";

// Art direction: the landscape photograph from Tailwind's md up and on a phone
// on its side (the land variant, app/globals.css), the portrait one on the
// upright phone.
const MD = "(min-width: 48rem)";
const LAND = "(orientation: landscape) and (max-height: 31.25rem)";
const WIDE = `${MD}, ${LAND}`;
const TALL = `not (${MD} or (${LAND}))`;

const common = {
  alt: "Stone villa with an infinity pool on an olive-covered hillside above the sea at sunset",
  fill: true,
  preload: true,
  fetchPriority: "high",
} as const;

const wide = getImageProps({ ...common, src: "/images/hero.webp", sizes: "100vw" }).props;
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
