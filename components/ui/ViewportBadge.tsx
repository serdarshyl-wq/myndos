"use client";

import { useSyncExternalStore } from "react";
import { MOBILE } from "@/lib/constants";

// TEMPORARY, for testing on devices: the screen's size and which kind of
// screen it counts as, top right over everything. Remove before going live.
// Mobile below 768 px; an upright screen up to 1024 px a portrait tablet; on
// its side up to 1280 px a landscape tablet; beyond, PC. Then the layout the
// site takes: mobile below 1200 px (MOBILE), PC from there.
function mode(w: number, h: number) {
  if (w < 768) return w > h ? "Mobil (yatay)" : "Mobil";
  if (h >= w && w <= 1024) return "Dikey tablet";
  if (w > h && w <= 1280) return "Yatay tablet";
  return "PC";
}

const subscribe = (change: () => void) => {
  addEventListener("resize", change);
  return () => removeEventListener("resize", change);
};
const read = () =>
  `${innerWidth} × ${innerHeight} · ${mode(innerWidth, innerHeight)} · ${matchMedia(MOBILE).matches ? "mobil düzen" : "PC düzeni"}`;

export default function ViewportBadge() {
  const text = useSyncExternalStore(subscribe, read, () => null);
  if (!text) return null;

  return (
    <p className="pointer-events-none fixed top-1 right-1 z-[60] rounded-md bg-obsidian/85 px-2 py-1 font-satoshi text-xs font-medium text-bone">
      {text}
    </p>
  );
}
