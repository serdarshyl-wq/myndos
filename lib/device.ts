export type TourTier = "desktop" | "mobile";

// Phones and small tablets get the lighter 3D package (ETC1S lightmaps,
// smaller textures, no distant plants); everything else the desktop one.
export const tourTier = (): TourTier =>
  matchMedia("(pointer: coarse) and (max-width: 1023px)").matches ? "mobile" : "desktop";
