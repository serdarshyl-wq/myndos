import type { Ref } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";

// Art direction: the portrait photograph below Tailwind's md (the mobile
// layout), the landscape one from md up.
const MD = "(min-width: 48rem)";
const BELOW_MD = `not all and ${MD}`;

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
  for (const [props, media] of [[wide, MD], [tall, BELOW_MD]] as const) {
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
      <source media={MD} srcSet={wide.srcSet} sizes={wide.sizes} />
      <img ref={ref} {...tall} alt={common.alt} className="object-cover object-top" />
    </picture>
  );
}
