import { getImageProps } from "next/image";
import pictures from "@/lib/imageWidths.json";
import { imageAt } from "@/lib/imageLoader";

// The home page's opening photograph (components/ui/HeroPicture.tsx), here so
// a link to the home page can fetch the same file ahead (lib/pagePictures.ts).
// Art direction by the screen's shape: the portrait photograph on an upright
// screen in the mobile layout (a phone or tablet held upright), the landscape
// one on any screen on its side and in the desktop layout (lib/constants.ts:
// MOBILE, from 1200 px). An upright phone stops at the 1080 px copy (~75 KB):
// the intro waits for this photograph, and the original (337 KB) would come
// in on 3x screens. An upright tablet keeps the original.
export const HERO_WIDE = "(orientation: landscape), (width >= 75rem)";
export const HERO_TABLET = "(orientation: portrait) and (48rem <= width < 75rem)";
const PHONE = "(orientation: portrait) and (width < 48rem)";
const PHONE_MAX_WIDTH = 1080;
const TALL_SRC = "/images/hero-mobile.webp";

export const HERO_ALT = "Stone villa with an infinity pool on an olive-covered hillside above the sea at sunset";

const common = { alt: HERO_ALT, fill: true, preload: true, fetchPriority: "high" } as const;

// The box is 110% of the screen tall: covered, the 2752 x 1536 photo shows
// at least 197vh wide.
export const heroWide = getImageProps({ ...common, src: "/images/hero.webp", sizes: "max(100vw, 197vh)" }).props;
// Portrait screens cover by height: the box is 110% of the screen tall and the
// photo 1536 x 2752, so it shows 61vh wide.
export const heroTall = getImageProps({ ...common, src: TALL_SRC, sizes: "max(100vw, 61vh)" }).props;
export const heroPhone = {
  ...heroTall,
  srcSet: pictures.widths
    .filter((width) => width <= PHONE_MAX_WIDTH)
    .map((width) => `${imageAt(TALL_SRC, width)} ${width}w`)
    .join(", "),
};

// Each with the screens it is for: exactly one fits any screen.
export const HERO_PICTURES = [
  [heroWide, HERO_WIDE],
  [heroTall, HERO_TABLET],
  [heroPhone, PHONE],
] as const;
