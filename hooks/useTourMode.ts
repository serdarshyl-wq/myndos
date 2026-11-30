import { useSyncExternalStore } from "react";
import type { TourMode } from "@/lib/tourMode";

const subscribe = () => () => {};
const read = (): TourMode => (document.documentElement.dataset.tourMode === "images" ? "images" : "3d");

// Section 3's mode as the <head> script set it (lib/tourMode.ts). On the
// server and while hydrating it reads "3d", the same markup; the image tour
// follows at once, before anything of the tour is set up (lib/setupQueue).
export const useTourMode = () => useSyncExternalStore(subscribe, read, (): TourMode => "3d");
