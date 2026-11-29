import { useSyncExternalStore } from "react";

// Below Tailwind's lg: the villa panel is a full-screen sheet there.
export const NARROW = "(max-width: 1023px)";

const subscribe = (change: () => void) => {
  const list = matchMedia(NARROW);
  list.addEventListener("change", change);
  return () => list.removeEventListener("change", change);
};

// A screen narrower than lg; false on the server.
export const useNarrow = () => useSyncExternalStore(subscribe, () => matchMedia(NARROW).matches, () => false);
