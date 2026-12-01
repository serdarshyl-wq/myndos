// The overall colour (the mean) of every opaque picture in public/images, for
// the ground a picture's box shows until the picture is in
// (components/ui/QueuedImage). The mean, not sharp's "dominant": that picks
// one coarse bin, often an extreme (a white sky, a black shadow).
// Pictures with transparency (the fog) get none. Writes lib/imageColors.json.
// Run again whenever pictures change:
//   node scripts/image-colors.mjs
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(site, "public/images");
const hex = (v) => v.toString(16).padStart(2, "0");

const colors = {};
for (const file of (await readdir(dir)).filter((f) => f.endsWith(".webp")).sort()) {
  const { isOpaque, channels } = await sharp(path.join(dir, file)).stats();
  if (isOpaque) colors[`/images/${file}`] = `#${channels.slice(0, 3).map((c) => hex(Math.round(c.mean))).join("")}`;
}
await writeFile(path.join(site, "lib/imageColors.json"), `${JSON.stringify(colors, null, 2)}\n`);
console.log(`${Object.keys(colors).length} colours`);
