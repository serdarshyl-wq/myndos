"use client";

import { useCallback, useState, type CSSProperties } from "react";
import PlotLabel from "@/components/ui/PlotLabel";
import PlotLayer from "@/components/ui/PlotLayer";
import { PLAN, PLAN_H, PLAN_IMAGE, PLAN_W } from "@/lib/sitePlanView";

// The Villas page's site plan: the cam_siteplan render with the plot outlines
// over it. The frame takes the screen's width and what height is left under
// the head (never more than the render's own 16:9), so the head and all 24
// plots fit the first screen. Inside it, the render and the outlines share one
// 16:9 stage, cropped top and bottom by moving the stage (PLAN.crop), so the
// outlines never leave the picture. Hovering a plot lifts it and shows its
// label; clicking or Enter picks it. On touch screens a tap picks it.
export default function SitePlan({ className = "" }: { className?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const pick = useCallback((id: number) => setPicked((current) => (current === id ? null : id)), []);
  const label = hover ?? picked;

  return (
    <section
      aria-label="Site plan"
      className={`relative overflow-hidden bg-obsidian [container-type:size] ${className}`}
    >
      <div
        className="absolute inset-x-0 aspect-video"
        style={{ top: `calc((100cqh - 56.25cqw) * ${PLAN.crop})` } as CSSProperties}
      >
        <picture>
          <source type="image/avif" srcSet={PLAN_IMAGE.avif} sizes="100vw" />
          <source type="image/webp" srcSet={PLAN_IMAGE.webp} sizes="100vw" />
          {/* A plain img: next/image cannot offer AVIF and WebP of an unoptimised image. */}
          <img
            src={PLAN_IMAGE.fallback}
            alt={PLAN_IMAGE.alt}
            width={PLAN_W}
            height={PLAN_H}
            fetchPriority="high"
            className="absolute inset-0 size-full"
          />
        </picture>
        <PlotLayer hover={hover} picked={picked} onHover={setHover} onPick={pick} />
        {label !== null && <PlotLabel id={label} />}
      </div>
    </section>
  );
}
