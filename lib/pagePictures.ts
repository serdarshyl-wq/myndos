import { getImageProps } from "next/image";
import { ARCHITECTURE_IMAGE } from "@/lib/architecture";
import { HERO_PICTURES } from "@/lib/heroPicture";
import { LOCATION_IMAGE } from "@/lib/location";
import { PAGE_INTRO_SIZES } from "@/lib/page";
import { PLAN_IMAGE, PLAN_SIZES } from "@/lib/sitePlanView";

// The photograph each page opens on, with the srcset and sizes the page itself
// gives it, so the same file comes in; the home page's by the screen's shape.
// Loaded only once a link is pointed at (components/ui/TransitionLink.tsx).
type Opening = { srcSet?: string; sizes?: string; media?: string };

const opening = (src: string, sizes: string): Opening[] => [getImageProps({ src, alt: "", fill: true, sizes }).props];

const PAGE_PICTURES: Record<string, Opening[]> = {
  "/": HERO_PICTURES.map(([{ srcSet, sizes }, media]) => ({ srcSet, sizes, media })),
  "/villas": opening(PLAN_IMAGE.src, PLAN_SIZES),
  "/architecture": opening(ARCHITECTURE_IMAGE.src, PAGE_INTRO_SIZES),
  "/location": opening(LOCATION_IMAGE.src, PAGE_INTRO_SIZES),
};

const fetched = new Set<string>();

// Fetches and decodes the photograph the page at `href` opens on, so it is in
// by the time the page transition's fog clears.
export function preloadPagePicture(href: string) {
  const { pathname } = new URL(href, location.href);
  if (pathname === location.pathname || fetched.has(pathname)) return;
  const picture = PAGE_PICTURES[pathname]?.find(({ media }) => !media || matchMedia(media).matches);
  if (!picture?.srcSet) return;
  fetched.add(pathname);
  const img = new Image();
  img.fetchPriority = "high";
  // Sizes first: the file is picked by them.
  img.sizes = picture.sizes ?? "";
  img.srcset = picture.srcSet;
  void img.decode().catch(() => {});
}
