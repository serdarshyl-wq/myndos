"use client";

import type { RefObject } from "react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import FloorPlan from "@/components/ui/FloorPlan";
import MiniPlan from "@/components/ui/MiniPlan";
import StatusMark from "@/components/ui/StatusMark";
import VillaGallery from "@/components/ui/VillaGallery";
import { useDialog } from "@/hooks/useDialog";
import { useNarrow } from "@/hooks/useNarrow";
import {
  ROW_ELEVATION,
  SEA_DISTANCE,
  STATUS_LABEL,
  VILLAS,
  VILLA_SHARED,
  plotSize,
  villaNumber,
} from "@/lib/villas";

type Props = {
  ref: RefObject<HTMLElement | null>; // moved in and out by useVillaSplit
  id: number | null; // the open villa; null: closed
  opener: RefObject<HTMLElement | null>; // focus goes back here on closing
  onClose: () => void;
  onStep: (step: 1 | -1) => void;
  onSeeAvailable: () => void;
};

const H3 =
  "mb-4 font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";
const ICON =
  "flex size-11 items-center justify-center rounded-full border border-obsidian/20 font-satoshi text-lg text-obsidian transition-colors hover:border-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian";

// The villa detail panel: the right 45% of a wide screen, beside the shrunk
// site plan; a full-screen sheet from below on narrower ones, the villa marked
// on a small plan at its top (useVillaSplit moves it). It scrolls on its own
// (the smooth scroll, paused for the page, leaves it be), with no bar, like
// the page.
// It holds the villa's pictures, its facts, what all villas share, the floor
// plan and the request form (a waitlist for reserved villas; sold ones point
// back to the available ones). The arrows step to the villa before / after.
// Beside the plan it is not modal: a plot can still be picked.
export default function VillaPanel({
  ref,
  id,
  opener,
  onClose,
  onStep,
  onSeeAvailable,
}: Props) {
  const narrow = useNarrow();
  useDialog(ref, id !== null, onClose, opener);
  const villa = id ? VILLAS[id - 1] : null;
  const sea = villa ? SEA_DISTANCE[villa.row] : null;

  return (
    villa && (
      <aside
        ref={ref}
        role="dialog"
        aria-modal={narrow}
        aria-labelledby="villa-panel-title"
        data-lenis-prevent
        className="fixed inset-0 z-46 overflow-y-auto overscroll-contain bg-bone [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-16 text-obsidian lg:left-auto lg:w-[45%] lg:border-l lg:border-obsidian/15"
      >
        <div className="flex items-center justify-between px-8 pt-8">
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous villa"
              onClick={() => onStep(-1)}
              className={ICON}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next villa"
              onClick={() => onStep(1)}
              className={ICON}
            >
              →
            </button>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className={ICON}
          >
            ×
          </button>
        </div>
        <MiniPlan id={villa.id} className="mx-auto mt-6 w-56 lg:hidden" />
        <div className="mt-6">
          <VillaGallery />
        </div>

        <div data-panel-body className="px-8">
          <p className="mt-10 font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase">
            Villa
          </p>
          <h2
            id="villa-panel-title"
            className="mt-2 font-zodiak text-7xl leading-none"
          >
            {villaNumber(villa.id)}
          </h2>
          <p className="mt-5 flex items-center gap-3 font-satoshi text-sm font-medium tracking-[0.2em] uppercase">
            <StatusMark status={villa.status} />
            {STATUS_LABEL[villa.status]}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-obsidian/15 pt-6 font-satoshi">
            {[
              { label: "Plot", value: plotSize(villa.plot) },
              { label: "Row", value: `Row ${villa.row}` },
              {
                label: "Elevation",
                value: `≈ ${ROW_ELEVATION[villa.row]} m above sea`,
              },
              { label: "To the sea", value: sea ? `≈ ${sea} m` : "—" },
              ...VILLA_SHARED,
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase">
                  {label}
                </dt>
                <dd className="mt-1 text-base font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`mt-12 ${H3}`}>Ground floor plan</h3>
          <div className="rounded-2xl border border-obsidian/15 p-4">
            <FloorPlan />
          </div>

          {/* TODO: copy */}
          {villa.status === "sold" ? (
            <div className="mt-12 border-t border-obsidian/15 pt-8">
              <p className="font-zodiak text-3xl leading-tight">
                This villa is sold
              </p>
              <button
                type="button"
                onClick={onSeeAvailable}
                className="mt-6 h-12 rounded-full bg-obsidian px-8 font-satoshi text-sm font-medium tracking-[0.2em] text-bone uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian"
              >
                See available villas
              </button>
            </div>
          ) : (
            <div className="mt-12 border-t border-obsidian/15 pt-8">
              <h3 className="mb-6 font-zodiak text-3xl leading-tight">
                {villa.status === "reserved"
                  ? "Join the waitlist"
                  : "Book a viewing"}
              </h3>
              <EnquiryForm
                key={villa.id}
                villa={villa.id}
                kind={villa.status === "reserved" ? "waitlist" : "viewing"}
              />
            </div>
          )}
        </div>
      </aside>
    )
  );
}
