import { useCallback, useEffect, useState } from "react";
import { ALL_FILTERS, readFilters, readVilla, villasUrl, type VillaFilters } from "@/lib/villaFilters";

// The Villas list's filters, kept in the URL so a filtered list can be shared.
// The page is static, so the URL is read once on arrival (the first paint
// shows every villa) and rewritten in place on every change.
export function useVillaFilters() {
  const [filters, setState] = useState<VillaFilters>(ALL_FILTERS);

  useEffect(() => {
    const read = () => setState(readFilters(location.search));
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
