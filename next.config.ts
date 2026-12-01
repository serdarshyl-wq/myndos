import type { NextConfig } from "next";
import pictures from "./lib/imageWidths.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The CSS comes inside the HTML (~13 KB compressed), not as a file the first
  // paint waits for: the bone ground and the intro's first frame show at once.
  experimental: { inlineCss: true },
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
