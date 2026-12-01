import type { Ref } from "react";
import Image from "next/image";
import PlotLabel from "@/components/ui/PlotLabel";
import PlotLayer from "@/components/ui/PlotLayer";
import { layoutSizes } from "@/lib/constants";
import { PLAN_CROP, PLAN_IMAGE } from "@/lib/sitePlanView";

type Props = {
  ref?: Ref<HTMLElement>;
  hover: number | null;
  picked: number | null;
  open: number | null; // the villa open in the panel
  kept: Set<number>; // the villas the list's filters keep; the rest fade
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
};

// The Villas page's site plan: the whole aerial picture, full width at 16:9,
// with the plot outlines over it. All 24 plots lie in its upper two thirds, so
// they show on the first screen under the head; scrolling on uncovers the
// shore and the sea. Mobile: cropped to the plots, so their numbers read
// (styles/sections/villas.css). A hovered or picked plot shows its label.
// With a villa open it shrinks to the left beside the panel (useVillaSplit);
// the panel tells the villa, so no label.
export default function SitePlan({ ref, hover, picked, open, kept, onHover, onOpen }: Props) {
  const label = open === null ? (hover ?? picked) : null;

  return (
    <section
      ref={ref}
      aria-label="Site plan"
      className="site-plan relative w-full overflow-hidden bg-obsidian"
      style={PLAN_CROP}
    >
      {/* The picture and its plots together, the whole picture's size: on a
          phone enlarged and shifted so the plan shows the crop. */}
      <div className="site-plan-canvas absolute inset-0">
        <Image
          src={PLAN_IMAGE.src}
          alt={PLAN_IMAGE.alt}
          fill
          priority
          sizes={layoutSizes("100vw", "145vw")}
          className="object-cover"
        />
        <PlotLayer hover={hover} picked={picked} open={open} kept={kept} onHover={onHover} onPick={onOpen} />
        {label !== null && <PlotLabel id={label} />}
      </div>
    </section>
  );
}
