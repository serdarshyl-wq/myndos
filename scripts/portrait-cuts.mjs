// Portrait cuts of the landscape pictures that cover a box on an upright
// phone: there the box shows only a narrow slice of the picture, yet its
// srcset would bring the whole original (up to 865 KB). The cut is that slice
// at the original's full resolution, so the phone shows the very same
// pixels, at a third of the weight or less.
// A cut is taken where the picture's object-position puts the visible slice
// (x: 0 left, 0.5 centre, 1 right) and is a little wider than the widest box
// it covers on an upright phone (measured from 360 x 780 to 430 x 932, and
// 375 x 667), so the boxes' movements never show its edges:
//   screen: a box as large as the screen (the tour's opening and stops, Why's
//           harbour photograph, the final call to action), at most 0.56
//           wide: cut 3:5 (0.6);
//   card:   Surroundings' photograph card, at most 0.99 wide: cut 1:1.
// components/ui/QueuedImage.tsx gives a cut to upright phones only (an
// upright tablet, a phone on its side and the desktop keep the srcset).
// Writes public/images/w/<name>-<kind>.webp and lib/imageCuts.json. Run
// again whenever the pictures change:
//   node scripts/portrait-cuts.mjs
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const QUALITY = 82; // as the copies (scripts/copy-assets.mjs)
const KINDS = { screen: 3 / 5, card: 1 };
const CUTS = [
  { name: "s3_hero", kind: "screen", x: 0.5 },
  { name: "s3-pool", kind: "screen", x: 0.5 },
  { name: "living_room", kind: "screen", x: 0.5 },
  { name: "kitchen", kind: "screen", x: 0.5 },
  { name: "bedroom", kind: "screen", x: 0.5 },
  { name: "s3-rooftop", kind: "screen", x: 0.5 },
  { name: "s3-final", kind: "screen", x: 0.5 },
  { name: "s5-harbour", kind: "screen", x: 0.5 },
  { name: "s2_rooftop", kind: "screen", x: 0.5 },
  { name: "hero-desktop", kind: "card", x: 0.5 },
  { name: "s2_luxury_villa", kind: "card", x: 0.5 },
];

const cuts = {};
for (const { name, kind, x } of CUTS) {
  const source = path.join(site, "public/images", `${name}.webp`);
  const { width, height } = await sharp(source).metadata();
  const cutWidth = Math.round(height * KINDS[kind]);
  const left = Math.round((width - cutWidth) * x);
  const file = `/images/w/${name}-${kind}.webp`;
  const { size } = await sharp(source)
    .extract({ left, top: 0, width: cutWidth, height })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(path.join(site, "public", file));
  (cuts[`/images/${name}.webp`] ||= {})[kind] = file;
  console.log(`${file} ${cutWidth}x${height} ${Math.round(size / 1024)} KB`);
}
await writeFile(path.join(site, "lib/imageCuts.json"), `${JSON.stringify(cuts, null, 2)}\n`);
