import { FLYIN } from "@/lib/villaZoom";

type Connection = { saveData?: boolean; effectiveType?: string };

// The smaller film on narrow screens, with saved data or on a slow link.
export function flyinSource() {
  const link = (navigator as Navigator & { connection?: Connection }).connection;
  const slow = link?.saveData || ["slow-2g", "2g", "3g"].includes(link?.effectiveType ?? "");
  return innerWidth < 768 || slow ? FLYIN.mobile : FLYIN.desktop;
}
