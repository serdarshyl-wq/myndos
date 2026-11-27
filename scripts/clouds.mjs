// Turns the white-on-black fog photos into bone-coloured layers with alpha.
//   node scripts/clouds.mjs                  -> public/images/cloud-{full,edge}-bone.webp
//   node scripts/clouds.mjs --preview <dir>  -> also JPG previews over bone and the hero
// Originals are read, never overwritten.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const IMAGES = new URL("../public/images/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
// back (dense), front (wispy). Output widths keep each file under 80 KB with a
// lossless alpha: lossy alpha bands the soft fog into visible contour steps over
// the dark photo, while a smaller lossless one scales up without a trace.
const LAYERS = [
  { name: "cloud-full", width: 1376 },
  // The wisps are noisy: lossless alpha needs a smaller file (78 KB at 1024).
  { name: "cloud-edge", width: 1024 },
];
const HERO = "hero.webp";

const BONE = [0xed, 0xe6, 0xd6]; // brightest fog, and the Section 2 ground
const SHADE = [0xd9, 0xcf, 0xbc]; // shaded folds

const BLACK_CUT = 0.06; // luminance at or below this is fully transparent (no dark halo)
const WHITE_PCT = 0.99; // the photos never reach 1.0: this percentile counts as opaque
const SHADE_LUM = 0.5; // luminance mapped to SHADE; brighter blends toward BONE
const SOLID = 0.08; // bottom share of the height: opaque BONE
const FEATHER = 0.04; // share above SOLID that fades into it, so no hard line

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);

async function processLayer({ name, width: outWidth }) {
  const { data, info } = await sharp(join(IMAGES, `${name}.webp`))
    .removeAlpha()
    .resize(outWidth)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const count = width * height;

  const lum = new Float32Array(count);
  for (let p = 0, i = 0; p < count; p++, i += channels) {
    lum[p] = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
  }
  const white = Float32Array.from(lum).sort()[Math.floor(WHITE_PCT * (count - 1))];

  const out = Buffer.alloc(count * 4);
  const solidFrom = height * (1 - SOLID);
  const featherFrom = height * (1 - SOLID - FEATHER);

  for (let y = 0; y < height; y++) {
    // 0 above the feather, 1 inside the solid band.
    const base = y >= solidFrom ? 1 : y <= featherFrom ? 0 : smooth((y - featherFrom) / (solidFrom - featherFrom));
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const l = lum[p];
      const alpha = clamp01((l - BLACK_CUT) / (white - BLACK_CUT));
      const tone = clamp01((l - SHADE_LUM) / (white - SHADE_LUM));
      const o = p * 4;
      for (let c = 0; c < 3; c++) {
        out[o + c] = Math.round(lerp(lerp(SHADE[c], BONE[c], tone), BONE[c], base));
      }
      out[o + 3] = Math.round(lerp(alpha, 1, base) * 255);
    }
  }

  const file = join(IMAGES, `${name}-bone.webp`);
  const { size } = await sharp(out, { raw: { width, height, channels: 4 } })
    .webp({ quality: 70, alphaQuality: 100, effort: 6, smartSubsample: true })
    .toFile(file);
  console.log(`${name}-bone.webp  ${width}x${height}  ${(size / 1024).toFixed(1)} KB  (white point ${white.toFixed(3)})`);
  return file;
}

async function previews(dir, [full, edge]) {
  mkdirSync(dir, { recursive: true });
  const hero = join(IMAGES, HERO);
  const { width, height } = await sharp(hero).metadata();
  const fit = (f) => sharp(f).resize(width, height, { fit: "cover", position: "bottom" }).toBuffer();
  const [fullBuf, edgeBuf] = await Promise.all([fit(full), fit(edge)]);
  const bone = { create: { width, height, channels: 3, background: { r: BONE[0], g: BONE[1], b: BONE[2] } } };

  const jobs = {
    "bone-full": [bone, [fullBuf]],
    "bone-edge": [bone, [edgeBuf]],
    "hero-full": [hero, [fullBuf]],
    "hero-edge": [hero, [edgeBuf]],
    "hero-both": [hero, [fullBuf, edgeBuf]],
  };
  for (const [name, [base, layers]] of Object.entries(jobs)) {
    const file = join(dir, `${name}.jpg`);
    await sharp(await sharp(base).composite(layers.map((input) => ({ input }))).png().toBuffer())
      .resize(1600)
      .jpeg({ quality: 88 })
      .toFile(file);
    console.log("preview", file);
  }
}

const outputs = [];
for (const name of LAYERS) outputs.push(await processLayer(name));
const at = process.argv.indexOf("--preview");
if (at !== -1) await previews(process.argv[at + 1], outputs);
