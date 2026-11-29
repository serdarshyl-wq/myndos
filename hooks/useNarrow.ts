import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 767px)";
const subscribe = (change: () => void) => {
  const list = matchMedia(QUERY);
  list.addEventListener("change", change);
  return () => list.removeEventListener("change", change);
};

// A phone-sized screen (below Tailwind's md); false on the server.
export const useNarrow = () =>
  useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
