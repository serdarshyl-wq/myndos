// The pictures shown when a page is shared (lib/seo.ts: PAGES): 1200 x 630,
// cut from each page's own photographs (the home page's hero from its top,
// where the page shows it; the others from the centre). The home page's
// carries the MYNDOS mark at its bottom right, as the hero logo looks: Satoshi
// Medium, capitals, obsidian, with its soft dark shadow (0 0.02em 0.12em, 45 %).
// The font is read as OTF from outside this repo (../fonts, from the Satoshi
// download): its licence does not allow passing the font files on. Writes
// public/og/<page>.jpg. Run again whenever the photographs change:
//   node scripts/og-images.mjs
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FONT = path.resolve(site, "../fonts/Satoshi-Medium.otf");
const OBSIDIAN = "#2A2725";
const MARK = { text: "MYNDOS", size: 128, margin: 52 }; // px on the 1200 x 630 picture
const OG = [
  { page: "home", src: "hero.webp", position: "top", mark: true },
  { page: "villas", src: "villas.webp", position: "centre" },
  { page: "architecture", src: "s2_architectural_detail.webp", position: "centre" },
  { page: "location", src: "s5-harbour.webp", position: "centre" },
  { page: "buying", src: "s2_villas.webp", position: "centre" },
  { page: "contact", src: "s2_luxury_villa.webp", position: "centre" },
];

const word = () =>
  sharp({
    text: {
      text: `<span foreground="${OBSIDIAN}">${MARK.text}</span>`,
      font: `Satoshi Medium ${MARK.size}px`,
      fontfile: FONT,
      rgba: true,
      dpi: 72,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

// The mark and its shadow, placed at the bottom right of a 1200 x 630 picture.
async function mark() {
  const { data, info } = await word();
  const pad = Math.round(MARK.size * 0.4); // room for the blur
  const shadow = await sharp({
    create: { width: info.width + 2 * pad, height: info.height + 2 * pad, channels: 4, background: "#0000" },
  })
    .composite([{ input: data, left: pad, top: pad + Math.round(MARK.size * 0.02) }])
    .blur((MARK.size * 0.12) / 2)
    .linear([1, 1, 1, 0.45], [0, 0, 0, 0])
    .png()
    .toBuffer();
  const left = 1200 - MARK.margin - info.width;
  const top = 630 - MARK.margin - info.height;
  return [
    { input: shadow, left: left - pad, top: top - pad },
    { input: data, left, top },
  ];
}

await mkdir(path.join(site, "public/og"), { recursive: true });
for (const { page, src, position, mark: marked } of OG) {
  const out = path.join(site, "public/og", `${page}.jpg`);
  const picture = sharp(path.join(site, "public/images", src)).resize(1200, 630, { fit: "cover", position });
  if (marked) picture.composite(await mark());
  const { size } = await picture.jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log(`og/${page}.jpg ${Math.round(size / 1024)} KB`);
}
