import { AnimatePresence } from "motion/react";
import FilterBar from "@/components/ui/FilterBar";
import VillaCard from "@/components/ui/VillaCard";
import type { VillaFilters } from "@/lib/villaFilters";
import { VILLA_SHARED, type Villa } from "@/lib/villas";

type Props = {
  villas: Villa[];
  filters: VillaFilters;
  hover: number | null;
  picked: number | null;
  reduced: boolean;
  onFilters: (next: Partial<VillaFilters>) => void;
  onHover: (id: number | null) => void;
  onOpen: (id: number) => void;
};

// "All villas" under the site plan: one line of what they share, the filters,
// and the cards. Cards move to their new places when the filters change.
export default function VillaList({ villas, filters, hover, picked, reduced, onFilters, onHover, onOpen }: Props) {
  return (
    <section aria-labelledby="villas-heading" className="px-8 pt-24 pb-32 text-obsidian">
      <div className="mb-10 flex items-end justify-between gap-12">
        <h2 id="villas-heading" className="font-zodiak text-[3vw] leading-none font-normal">
          All villas
        </h2>
        <dl className="flex gap-10 font-satoshi text-sm">
          {VILLA_SHARED.map(({ label, value }) => (
            <div key={label} className="flex gap-3">
              <dt className="font-medium tracking-[0.2em] text-obsidian/60 uppercase">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FilterBar filters={filters} onChange={onFilters} />
      <div aria-live="polite" className="mt-10 grid grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {villas.map((villa, index) => (
            <VillaCard
              key={villa.id}
              villa={villa}
              index={index}
              lit={hover === villa.id}
              picked={picked === villa.id}
              reduced={reduced}
              onHover={onHover}
              onOpen={onOpen}
            />
          ))}
        </AnimatePresence>
        {villas.length === 0 && (
          // TODO: copy
          <p className="col-span-4 rounded-2xl border border-dashed border-obsidian/30 p-12 text-center font-satoshi">
            No villas match these filters.
          </p>
        )}
      </div>
    </section>
  );
}
