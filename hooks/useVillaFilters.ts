import { useCallback, useEffect, useState } from "react";
import { ALL_FILTERS, filterVillas, readFilters, readVilla, villasUrl, type VillaFilters } from "@/lib/villaFilters";

// The Villas list's filters, kept in the URL so a filtered list can be shared.
// The page is static, so the URL is read once on arrival (the first paint
// shows every villa) and rewritten in place on every change. Arriving on a
// villa the filters leave out (?villa=), they are dropped (the order stays),
// so the panel's arrows step through a list that holds it.
export function useVillaFilters() {
  const [filters, setState] = useState<VillaFilters>(ALL_FILTERS);

  useEffect(() => {
    const read = () => setState(readFilters(location.search));
    const villa = readVilla(location.search);
    const arrived = readFilters(location.search);
    if (villa !== null && !filterVillas(arrived).some(({ id }) => id === villa)) {
      const all = { ...arrived, status: null, row: null };
      history.replaceState(history.state, "", villasUrl(all, villa));
    }
    read();
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, []);

  const setFilters = useCallback((next: Partial<VillaFilters>) => {
    setState((current) => {
      const merged = { ...current, ...next };
      history.replaceState(history.state, "", villasUrl(merged, readVilla(location.search)));
      return merged;
    });
  }, []);

  return [filters, setFilters] as const;
}
