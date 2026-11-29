"use client";

import pictures from "@/lib/imageWidths.json";

const originals: Record<string, number> = pictures.originals;

// A picture's copy `width` px wide, made by scripts/copy-assets.mjs in a w/
// folder beside it; the original itself from its own width up, or when it
// has no copies.
export function imageAt(src: string, width: number) {
  const original = originals[src];
  if (!original || width >= original) return src;
  return src.replace(/([^/]+)\.webp$/, `w/$1-${width}.webp`);
}

// next/image's loader (next.config.ts): every width of a srcset is one of
// those copies, so the browser takes the smallest that fills the `sizes` it
// is given. Next itself resizes nothing.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return imageAt(src, width);
}
