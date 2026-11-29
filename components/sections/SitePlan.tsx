import type { Ref } from "react";
import Image from "next/image";
import PlotLabel from "@/components/ui/PlotLabel";
import PlotLayer from "@/components/ui/PlotLayer";
import { PLAN_IMAGE } from "@/lib/sitePlanView";
import { CLOSEUP } from "@/lib/villaZoom";

type Props = {
  ref?: Ref<HTMLElement>;
  hover: number | null;
  picked: number | null;
  kept: Set<number>; // the villas the list's filters keep; the rest fade
  closeup: boolean; // fetch the close picture (wanted once a villa is near opening)
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
};

// The Villas page's site plan: the whole aerial picture, full width at 16:9,
// with the plot outlines over it. All 24 plots lie in its upper two thirds, so
// they show on the first screen under the head; scrolling on uncovers the
// shore and the sea. A hovered or picked plot shows its label. Opening a villa
// moves picture and outlines in together ([data-zoom]) and fades to the close
// picture ([data-closeup]) (useVillaZoom).
export default function SitePlan({ ref, hover, picked, kept, closeup, onHover, onOpen }: Props) {
  const label = hover ?? picked;

  return (
    <section ref={ref} aria-label="Site plan" className="relative aspect-video w-full overflow-hidden bg-obsidian">
      <div data-zoom className="absolute inset-0 will-change-transform">
        <Image src={PLAN_IMAGE.src} alt={PLAN_IMAGE.alt} fill priority unoptimized sizes="100vw" className="object-cover" />
        <PlotLayer hover={hover} picked={picked} kept={kept} onHover={onHover} onPick={onOpen} />
        {label !== null && <PlotLabel id={label} />}
      </div>
      {closeup && (
        <div data-closeup className="invisible absolute inset-0 opacity-0">
          <Image src={CLOSEUP.src} alt={CLOSEUP.alt} fill unoptimized sizes="100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}
