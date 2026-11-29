import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useVillaZoom } from "@/hooks/useVillaZoom";
import { scrollToY } from "@/lib/scroll";
import { readFilters, readVilla, villasUrl } from "@/lib/villaFilters";
import { ZOOM } from "@/lib/villaZoom";

const wait = (s: number) => new Promise((done) => setTimeout(done, s * 1000));

// Opening and closing a villa. openVilla(id), from a plot or a card: the page
// scrolls to the plan, the plan moves in on the plot and fades to the close
// picture (useVillaZoom), then the panel opens and the address gains
// ?villa=07 as a new history entry, so Back closes it. Closing runs it all
// backwards. While open, another villa (the arrows) swaps in place. Arriving
// on ?villa=07 opens it straight away, without the move.
export function useVillaPanel(plan: RefObject<HTMLElement | null>, reduced: boolean, onPick: (id: number) => void) {
  const zoom = useVillaZoom(plan, reduced);
  const [openId, setOpenId] = useState<number | null>(null);
  const [closeup, setCloseup] = useState(false); // the close picture, fetched once wanted
  const opener = useRef<HTMLElement | null>(null);
  const busy = useRef(false);
  const pushed = useRef(false);
  const afterClose = useRef<(() => void) | null>(null);
  const current = useRef<number | null>(null); // openId, for the listeners

  const show = useCallback(
    (id: number) => {
      onPick(id);
      current.current = id;
      setOpenId(id);
      // Under the close picture: once it is rendered, move the plan in place.
      requestAnimationFrame(() => requestAnimationFrame(() => zoom.jumpTo(id)));
    },
    [onPick, zoom],
  );

  const finishClose = useCallback(async () => {
    current.current = null;
    setOpenId(null);
    pushed.current = false;
    await zoom.zoomOut();
    afterClose.current?.();
    afterClose.current = null;
  }, [zoom]);

  const openVilla = useCallback(
    async (id: number) => {
      if (current.current !== null) {
        history.replaceState(history.state, "", villasUrl(readFilters(location.search), id));
        return show(id);
      }
      if (busy.current || !plan.current) return;
      busy.current = true;
      opener.current = document.activeElement as HTMLElement | null;
      onPick(id);
      setCloseup(true);
      history.pushState({ villa: id }, "", villasUrl(readFilters(location.search), id));
      pushed.current = true;
      const { top, height } = plan.current.getBoundingClientRect();
      const target = top + scrollY - Math.max(0, (innerHeight - height) / 2);
      if (Math.abs(target - scrollY) > 2) {
        scrollToY(target, reduced ? 0 : ZOOM.scrollFirst);
        await wait(reduced ? 0.05 : ZOOM.scrollFirst);
      }
      await zoom.zoomIn(id);
      current.current = id;
      setOpenId(id);
      busy.current = false;
    },
    [onPick, plan, reduced, show, zoom],
  );

  // Closing from the panel (button, Escape): back through history if the
  // panel added an entry, so Back and close agree; else just drop ?villa.
  const closeVilla = useCallback(
    (then?: () => void) => {
      afterClose.current = then ?? null;
      if (pushed.current) return history.back();
      history.replaceState(history.state, "", villasUrl(readFilters(location.search), null));
      void finishClose();
    },
    [finishClose],
  );

  // The address tells which villa is open: on arrival, and on Back / Forward.
  // Not while a villa is opening (its own address change is not news).
  useEffect(() => {
    const sync = () => {
      if (busy.current) return;
      const id = readVilla(location.search);
      if (id === null && current.current !== null) void finishClose();
      else if (id !== null && id !== current.current) {
        setCloseup(true);
        show(id);
      }
    };
    sync(); // arriving on ?villa=07
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, [finishClose, show]);

  return { openId, closeup, opener, openVilla, closeVilla };
}
