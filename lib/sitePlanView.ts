import sitePlan from "@/lib/sitePlan.json";

// The site plan's drawing space: the render's own pixels, so the plot
// outlines (0-1 in plots.json) land on it exactly, at any size.
export const PLAN_W = sitePlan.render.width;
export const PLAN_H = sitePlan.render.height;

export const PLAN_IMAGE = {
  alt: "Bird's-eye view of the Myndos Villas site: twenty-four villas on three curved terraces above the bay, with the sea in front.",
  avif: "/images/siteplan/siteplan_day_1920.avif 1920w, /images/siteplan/siteplan_day_3840.avif 3840w",
  webp: "/images/siteplan/siteplan_day_1920.webp 1920w, /images/siteplan/siteplan_day_3840.webp 3840w",
  fallback: "/images/siteplan/siteplan_day_1920.webp",
};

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
  // Where a frame shorter than the render crops it, 0 = keep the top, 1 =
  // keep the bottom. The plots fill 12-68 % of its height and the top row's
  // labels hang above them: this keeps both in view down to a frame 70 % as
  // tall as the render.
  crop: 0.1,
};
