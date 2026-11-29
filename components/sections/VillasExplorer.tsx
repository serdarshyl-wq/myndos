"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { LazyMotion } from "motion/react";
import SitePlan from "@/components/sections/SitePlan";
import VillaList from "@/components/sections/VillaList";
import VillaPanel from "@/components/ui/VillaPanel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useVillaFilters } from "@/hooks/useVillaFilters";
import { useVillaPanel } from "@/hooks/useVillaPanel";
import { filterVillas } from "@/lib/villaFilters";
import { neighbour } from "@/lib/villas";

// Motion's layout features (cards moving to new places) load after the page.
const motionFeatures = () => import("motion/react").then((mod) => mod.domMax);

// The Villas page: its head, the site plan, the list, and the detail panel.
// Plan and list share what is hovered and picked: a hovered card lifts its
// plot, a hovered plot lights its card. The filters (kept in the URL) choose
// the cards and fade the other plots. A plot or a card opens its villa
// (useVillaPanel: the move into the plan, the film, then the panel).
export default function VillasExplorer({ head }: { head: ReactNode }) {
  const plan = useRef<HTMLElement>(null);
  const [filters, setFilters] = useVillaFilters();
  const [hover, setHover] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const { openId, opener, openVilla, closeVilla, prime } = useVillaPanel(plan, reduced, setPicked);
  const villas = useMemo(() => filterVillas(filters), [filters]);
  const kept = useMemo(() => new Set(villas.map(({ id }) => id)), [villas]);

  // A plot or card hovered (a card also on touch): the film starts loading.
  const hoverVilla = useCallback(
    (id: number | null) => {
      if (id !== null) prime?.();
      setHover(id);
    },
    [prime],
  );
  const close = useCallback(() => closeVilla(), [closeVilla]);
  // Sold: back to the list of the ones still to be had.
  const seeAvailable = useCallback(
    () => closeVilla(() => setFilters({ status: "available" })),
    [closeVilla, setFilters],
  );

  return (
    <LazyMotion features={motionFeatures} strict>
      {head}
      <SitePlan
        ref={plan}
        hover={openId === null ? hover : null}
        picked={picked}
        kept={kept}
        onHover={hoverVilla}
        onOpen={openVilla}
        onIntent={prime}
      />
      <VillaList
        villas={villas}
        filters={filters}
        hover={hover}
        picked={picked}
        reduced={reduced}
        onFilters={setFilters}
        onHover={hoverVilla}
        onOpen={openVilla}
      />
      <VillaPanel
        id={openId}
        reduced={reduced}
        opener={opener}
        onClose={close}
        onStep={(step) => openId && openVilla(neighbour(openId, step))}
        onSeeAvailable={seeAvailable}
      />
    </LazyMotion>
  );
}
