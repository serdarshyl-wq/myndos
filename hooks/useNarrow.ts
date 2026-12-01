import { useSyncExternalStore } from "react";
import { MOBILE } from "@/lib/constants";

// The mobile layout (narrower than 1200 px): the villa panel is a sheet from
// below there (styles/sections/villas.css), beside the plan from 1200 px up.
export const NARROW = MOBILE;

const subscribe = (change: () => void) => {
  const list = matchMedia(NARROW);
  list.addEventListener("change", change);
  return () => list.removeEventListener("change", change);
};

// The mobile layout; false on the server.
export const useNarrow = () => useSyncExternalStore(subscribe, () => matchMedia(NARROW).matches, () => false);
