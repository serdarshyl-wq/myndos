import type { NextConfig } from "next";
import pictures from "./lib/imageWidths.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // srcset widths = the copies scripts/copy-assets.mjs makes of every picture
  // (lib/imageLoader.ts serves them), and the originals' own width: a screen
  // that needs more than the largest copy gets the original.
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [...pictures.widths, Math.max(...Object.values(pictures.originals))],
    imageSizes: [],
  },
};

export default nextConfig;
