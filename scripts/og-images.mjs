// The pictures shown when a page is shared (lib/seo.ts: PAGES): 1200 x 630,
// cut from each page's own photographs (the home page's hero from its top,
// where the page shows it; the others from the centre). Writes
// public/og/<page>.jpg. Run again whenever the photographs change:
//   node scripts/og-images.mjs
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OG = [
  { page: "home", src: "hero.webp", position: "top" },
  { page: "villas", src: "villas.webp", position: "centre" },
  { page: "architecture", src: "s2_architectural_detail.webp", position: "centre" },
  { page: "location", src: "s5-harbour.webp", position: "centre" },
  { page: "buying", src: "s2_villas.webp", position: "centre" },
  { page: "contact", src: "s2_luxury_villa.webp", position: "centre" },
];

await mkdir(path.join(site, "public/og"), { recursive: true });
for (const { page, src, position } of OG) {
  const out = path.join(site, "public/og", `${page}.jpg`);
  const { size } = await sharp(path.join(site, "public/images", src))
    .resize(1200, 630, { fit: "cover", position })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log(`og/${page}.jpg ${Math.round(size / 1024)} KB`);
}
