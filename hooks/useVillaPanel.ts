import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { NARROW } from "@/hooks/useNarrow";
import { useVillaSplit } from "@/hooks/useVillaSplit";
import { scrollToY } from "@/lib/scroll";
import { readFilters, readVilla, villasUrl } from "@/lib/villaFilters";
import { SPLIT } from "@/lib/villaSplit";

const wait = (s: number) => new Promise((done) => setTimeout(done, s * 1000));

// The page to the plan, centred if it fits the screen. Narrow screens, where
// the panel covers all but the top of the screen: the villa's plot to the
// middle of that strip.
async function toPlan(plan: HTMLElement | null, id: number, time: number) {
  if (!plan) return;
  const plot = matchMedia(NARROW).matches ? plan.querySelectorAll("polygon")[id - 1] : null;
  const { top, height } = (plot ?? plan).getBoundingClientRect();
  const target = plot
    ? Math.max(0, top + height / 2 + scrollY - (innerHeight * SPLIT.sheetTop) / 2)
    : top + scrollY - Math.max(0, (innerHeight - height) / 2);
  if (Math.abs(target - scrollY) < 2) return;
  scrollToY(target, time);
  if (time) await wait(time);
}

// Opening and closing a villa. openVilla(id), from a plot or a card: the
// address gains ?villa=07 as a new history entry (so Back closes it), the page
// scrolls to the plan, then plan and panel move together (useVillaSplit).
// Closing runs it backwards. While open, another villa (the arrows, or a plot)
// only swaps the panel's content. Arriving on ?villa=07 starts open.
export function useVillaPanel(plan: RefObject<HTMLElement | null>, reduced: boolean, onPick: (id: number) => void) {
  const panel = useRef<HTMLElement>(null);
  const split = useVillaSplit(plan, panel, reduced);
  const [openId, setOpenId] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const busy = useRef(false);
  const pushed = useRef(false);
  const afterClose = useRef<(() => void) | null>(null);
  const current = useRef<number | null>(null); // openId, for the listeners

  // The panel is rendered at once, so the timeline can take hold of it.
  const mount = useCallback(
    (id: number) => {
      onPick(id);
      current.current = id;
      flushSync(() => setOpenId(id));
    },
    [onPick],
  );

  const swap = useCallback(
    (id: number, step: 1 | -1) => {
      mount(id);
      split.swap(step, id);
    },
    [mount, split],
  );

  const finishClose = useCallback(async () => {
    if (current.current === null) return;
    current.current = null;
    pushed.current = false;
    busy.current = true;
    await split.close();
    setOpenId(null);
    busy.current = false;
    afterClose.current?.();
    afterClose.current = null;
  }, [split]);

  const openVilla = useCallback(
    async (id: number, step?: 1 | -1) => {
      const was = current.current;
      if (was !== null) {
        if (id === was || busy.current) return;
        history.replaceState(history.state, "", villasUrl(readFilters(location.search), id));
        return swap(id, step ?? (id > was ? 1 : -1));
      }
      if (busy.current) return;
      busy.current = true;
      opener.current = document.activeElement as HTMLElement | null;
      onPick(id);
      history.pushState({ villa: id }, "", villasUrl(readFilters(location.search), id));
      pushed.current = true;
      await toPlan(plan.current, id, reduced ? 0 : SPLIT.scrollFirst);
      mount(id);
      await split.open(id);
      busy.current = false;
      // Closed (Escape, Back) while it was opening.
      if (readVilla(location.search) === null) void finishClose();
    },
    [finishClose, mount, onPick, plan, reduced, split, swap],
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
  // Not while a villa is opening or closing (its own address change is not news).
  useEffect(() => {
    const sync = async (arriving: boolean) => {
      if (busy.current) return;
      const id = readVilla(location.search);
      const was = current.current;
      if (id === null) return void (was !== null && finishClose());
      if (was !== null) return id !== was && swap(id, id > was ? 1 : -1);
      busy.current = true;
      await toPlan(plan.current, id, 0);
      mount(id);
      await split.open(id, arriving);
      busy.current = false;
    };
    void sync(true);
    const onPop = () => void sync(false);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [finishClose, mount, plan, split, swap]);

  return { openId, panel, opener, openVilla, closeVilla };
}
