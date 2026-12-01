import { PILL, PillFace } from "@/components/ui/PillButton";
import { ROW_CHIPS, SORTS, STATUS_CHIPS, type VillaFilters } from "@/lib/villaFilters";

const SELECT =
  "h-11 rounded-full border border-obsidian/20 bg-bone px-5 font-satoshi text-sm font-medium text-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian";

function Chips<T>({
  label,
  chips,
  value,
  onChange,
}: {
  label: string;
  chips: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-2">
      {chips.map((chip) => {
        const on = chip.value === value;
        return (
          <button
            key={chip.label}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(chip.value)}
            className={`${PILL} filter-chip ${on ? "border-obsidian" : "border-obsidian/20"}`}
          >
            <PillFace label={chip.label} tone={on ? "dark" : "light"} className="filter-chip-face flex h-11 items-center" />
          </button>
        );
      })}
    </div>
  );
}

// The list's filters in one row: status chips, row chips, and the order.
// Mobile: they wrap, the order across the screen (styles/sections/villas.css).
export default function FilterBar({
  filters,
  onChange,
}: {
  filters: VillaFilters;
  onChange: (next: Partial<VillaFilters>) => void;
}) {
  return (
    <div role="toolbar" aria-label="Filters" className="filter-bar flex items-center">
      <Chips label="Status" chips={STATUS_CHIPS} value={filters.status} onChange={(status) => onChange({ status })} />
      <span aria-hidden className="filter-divider h-6 w-px bg-obsidian/20" />
      <Chips label="Row" chips={ROW_CHIPS} value={filters.row} onChange={(row) => onChange({ row })} />
      <label className="filter-sort flex items-center gap-3 font-satoshi text-sm font-medium text-obsidian">
        Sort
        <select
          value={filters.sort}
          onChange={(event) => onChange({ sort: event.target.value as VillaFilters["sort"] })}
          className={`${SELECT} filter-select`}
        >
          {SORTS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
