// Offline: writes a depth map for each interior image of the tour, used for
// the parallax when a room takes over the screen. 1024 px wide, 8-bit grey
// PNG, white = near. Model: Depth Anything V2 Small (ONNX), downloaded once
// into this folder's node_modules. This folder has its own package.json so
// none of it reaches the site's dependencies or bundle. Run again when an
// interior image changes:
//   cd scripts/depth && npm install && npm run depth
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline, RawImage } from "@huggingface/transformers";

const IMAGES = ["living_room", "kitchen", "bedroom", "s3-pool", "s3-rooftop", "s3-final"];
const WIDTH = 1024;

const images = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/images");
await mkdir(path.join(images, "depth"), { recursive: true });

const estimate = await pipeline("depth-estimation", "onnx-community/depth-anything-v2-small", {
  dtype: "fp32",
});

for (const name of IMAGES) {
  const image = await RawImage.read(path.join(images, `${name}.webp`));
  const { depth } = await estimate(image);
  const height = Math.round((WIDTH * depth.height) / depth.width);
  const map = await depth.resize(WIDTH, height);
  await map.save(path.join(images, "depth", `${name}.png`));
  console.log(`${name}: ${image.width}x${image.height} -> depth/${name}.png ${WIDTH}x${height}`);
}
