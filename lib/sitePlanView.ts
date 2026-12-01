import type { CSSProperties } from "react";
import { layoutSizes } from "@/lib/constants";
import sitePlan from "@/lib/sitePlan.json";

// The site plan's drawing space: the render's own pixels, so the plot
// outlines (0-1 in plots.json) land on it exactly, at any size.
export const PLAN_W = sitePlan.render.width;
export const PLAN_H = sitePlan.render.height;

// Aligned pixel for pixel with the cam_siteplan render the plots were
// measured on, so the same 0-1 outlines land on it.
export const PLAN_IMAGE = {
  src: "/images/villas.webp",
  alt: "Bird's-eye view of the Myndos Villas site: twenty-four villas on three curved terraces above the bay, with the sea in front.",
};
// Across the page; on a phone enlarged to the crop (PLAN_CROP).
export const PLAN_SIZES = layoutSizes("100vw", "145vw");

// The plots in drawing space: outline points, where the number sits, and the
// top centre the label hangs from.
export const PLAN_PLOTS = sitePlan.plots.map(({ id, corners, center, bbox }) => ({
  id,
  points: corners.map(([x, y]) => `${(x * PLAN_W).toFixed(1)},${(y * PLAN_H).toFixed(1)}`).join(" "),
  center: [center[0] * PLAN_W, center[1] * PLAN_H] as const,
  top: [center[0], bbox[1]] as const, // 0-1
}));

export const PLAN = {
  numberSize: 40, // drawing units (about 20 px at 1920 wide)
  dash: "14 10", // reserved plots' outline
  pill: { width: 76, height: 52 }, // the dark pill behind a number, drawing units
};

// Where the plots lie on the picture, 0-1: the mini plans' frame.
const xs = sitePlan.plots.flatMap(({ corners }) => corners.map(([x]) => x));
const ys = sitePlan.plots.flatMap(({ corners }) => corners.map(([, y]) => y));
export const PLOTS_EXTENT = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };

// On a phone the plan is cropped to its plots, with this margin round them
// (shares of the picture), so they are large enough to read and to tap. As CSS
// variables for styles/sections/villas.css: the crop's left and top edges,
// its width and height.
const CROP_MARGIN = { x: 0.016, y: 0.05 };
export const PLAN_CROP = {
  "--plan-x0": PLOTS_EXTENT.x0 - CROP_MARGIN.x,
  "--plan-y0": PLOTS_EXTENT.y0 - CROP_MARGIN.y,
  "--plan-w": PLOTS_EXTENT.x1 - PLOTS_EXTENT.x0 + 2 * CROP_MARGIN.x,
  "--plan-h": PLOTS_EXTENT.y1 - PLOTS_EXTENT.y0 + 2 * CROP_MARGIN.y,
} as CSSProperties;
