import type { Ref } from "react";
import Image from "next/image";
import PlotLabel from "@/components/ui/PlotLabel";
import PlotLayer from "@/components/ui/PlotLayer";
import { PLAN_IMAGE } from "@/lib/sitePlanView";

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
// shore and the sea. A hovered or picked plot shows its label. With a villa
// open it shrinks to the left beside the panel (useVillaSplit); the panel
// tells the villa, so no label.
export default function SitePlan({ ref, hover, picked, open, kept, onHover, onOpen }: Props) {
  const label = open === null ? (hover ?? picked) : null;

  return (
    <section ref={ref} aria-label="Site plan" className="relative aspect-video w-full overflow-hidden bg-obsidian">
      <Image src={PLAN_IMAGE.src} alt={PLAN_IMAGE.alt} fill priority unoptimized sizes="100vw" className="object-cover" />
      <PlotLayer hover={hover} picked={picked} open={open} kept={kept} onHover={onHover} onPick={onOpen} />
      {label !== null && <PlotLabel id={label} />}
    </section>
  );
}
