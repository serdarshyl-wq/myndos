"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { LazyMotion } from "motion/react";
import SitePlan from "@/components/sections/SitePlan";
import VillaList from "@/components/sections/VillaList";
import SplitQuote from "@/components/ui/SplitQuote";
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
// (useVillaPanel: the plan shrinks aside for the panel).
export default function VillasExplorer({ head }: { head: ReactNode }) {
  const plan = useRef<HTMLElement>(null);
  const [filters, setFilters] = useVillaFilters();
  const [hover, setHover] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const { openId, panel, opener, openVilla, closeVilla } = useVillaPanel(plan, reduced, setPicked);
  const villas = useMemo(() => filterVillas(filters), [filters]);
  const kept = useMemo(() => new Set(villas.map(({ id }) => id)), [villas]);

  const close = useCallback(() => closeVilla(), [closeVilla]);
  // Sold: back to the list of the ones still to be had.
  const seeAvailable = useCallback(
    () => closeVilla(() => setFilters({ status: "available" })),
    [closeVilla, setFilters],
  );

  return (
    <LazyMotion features={motionFeatures} strict>
      {head}
      <div className="relative">
        <SitePlan
          ref={plan}
          hover={openId === null ? hover : null}
          picked={picked}
          open={openId}
          kept={kept}
          onHover={setHover}
          onOpen={openVilla}
        />
        {/* Only beside the shrunk plan; with reduced motion the plan stays whole. */}
        {openId !== null && !reduced && <SplitQuote />}
      </div>
      <VillaList
        villas={villas}
        filters={filters}
        hover={hover}
        picked={picked}
        reduced={reduced}
        onFilters={setFilters}
        onHover={setHover}
        onOpen={openVilla}
      />
      <VillaPanel
        ref={panel}
        id={openId}
        opener={opener}
        onClose={close}
        onStep={(step) => openId && openVilla(neighbour(openId, step), step)}
        onSeeAvailable={seeAvailable}
      />
    </LazyMotion>
  );
}
