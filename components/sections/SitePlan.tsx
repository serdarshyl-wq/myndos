import type { Ref } from "react";
import Image from "next/image";
import PlotLabel from "@/components/ui/PlotLabel";
import PlotLayer from "@/components/ui/PlotLayer";
import { PLAN_IMAGE } from "@/lib/sitePlanView";

type Props = {
  ref?: Ref<HTMLElement>;
  hover: number | null;
  picked: number | null;
  kept: Set<number>; // the villas the list's filters keep; the rest fade
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
  onIntent?: () => void; // a touch on the plan: a villa may be opened soon
};

// The Villas page's site plan: the whole aerial picture, full width at 16:9,
// with the plot outlines over it. All 24 plots lie in its upper two thirds, so
// they show on the first screen under the head; scrolling on uncovers the
// shore and the sea. A hovered or picked plot shows its label. Opening a villa
// moves picture and outlines in together ([data-zoom]) while the outlines fade
// ([data-plot-layer]) (useVillaZoom), then the fly-in film plays over it
// ([data-flyin], sourceless until wanted) (useFlyin).
export default function SitePlan({ ref, hover, picked, kept, onHover, onOpen, onIntent }: Props) {
  const label = hover ?? picked;

  return (
    <section
      ref={ref}
      aria-label="Site plan"
      className="relative aspect-video w-full overflow-hidden bg-obsidian"
      onTouchStart={onIntent}
    >
      <div data-zoom className="absolute inset-0 will-change-transform">
        <Image src={PLAN_IMAGE.src} alt={PLAN_IMAGE.alt} fill priority unoptimized sizes="100vw" className="object-cover" />
        <div data-plot-layer className="absolute inset-0">
          <PlotLayer hover={hover} picked={picked} kept={kept} onHover={onHover} onPick={onOpen} />
          {label !== null && <PlotLabel id={label} />}
        </div>
      </div>
      <video
        data-flyin
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className="invisible absolute inset-0 size-full object-cover opacity-0"
      />
    </section>
  );
}
