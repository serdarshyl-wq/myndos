import type { NextConfig } from "next";
import pictures from "./lib/imageWidths.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // srcset widths = the copies scripts/copy-assets.mjs makes of every picture
  // (lib/imageLoader.ts serves them).
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: pictures.widths,
    imageSizes: [],
  },
};

export default nextConfig;
