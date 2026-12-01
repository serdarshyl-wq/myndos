"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import SitePlan from "@/components/sections/SitePlan";
import VillaList from "@/components/sections/VillaList";
import FilterBar from "@/components/ui/FilterBar";
import VillaPanel from "@/components/ui/VillaPanel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useVillaFilters } from "@/hooks/useVillaFilters";
import { useVillaPanel } from "@/hooks/useVillaPanel";
import { filterVillas } from "@/lib/villaFilters";
import { stepIn } from "@/lib/villas";

// The Villas page: its head, the filters, the site plan, the list, and the
// detail panel. Plan and list share what is hovered and picked: a hovered row
// lights its plot, a hovered plot lights its row. The filters (kept in the
// URL) choose the rows and fade the other plots. A plot or a row opens its
// villa (useVillaPanel: the plan moves aside for the panel). While it is
// open, a bone strip under the header ([data-header-veil]) hides the page
// behind it; on narrower screens a dark veil ([data-panel-scrim]) lies over
// the page above the panel.
// head and plan (the floor plans, for the panel) are rendered on the server.
export default function VillasExplorer({ head, plan: floorPlans }: { head: ReactNode; plan: ReactNode }) {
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
    <>
      {head}
      <div className="villas-filters scroll-mt-24">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>
      <SitePlan
        ref={plan}
        hover={openId === null ? hover : null}
        picked={picked}
        open={openId}
        kept={kept}
        onHover={setHover}
        onOpen={openVilla}
      />
      {/* A change of filters starts the list over at its first rows. */}
      <VillaList
        key={`${filters.status}-${filters.row}-${filters.sort}`}
        villas={villas}
        hover={hover}
        picked={picked}
        onHover={setHover}
        onOpen={openVilla}
      />
      {openId !== null && (
        <div data-header-veil aria-hidden className="pointer-events-none invisible fixed inset-x-0 top-0 z-44 bg-bone" />
      )}
      {/* Narrow screens: over the page above the panel, under the panel; a tap
          closes it, a swipe does nothing (Escape and the close button too). */}
      {openId !== null && (
        <div
          data-panel-scrim
          aria-hidden
          onClick={close}
          className="panel-scrim invisible fixed inset-0 z-46 touch-none bg-obsidian/40"
        />
      )}
      <VillaPanel
        ref={panel}
        id={openId}
        opener={opener}
        onClose={close}
        onStep={(step) => openId && openVilla(stepIn(villas, openId, step), step)}
        onSeeAvailable={seeAvailable}
        plan={floorPlans}
      />
    </>
  );
}
