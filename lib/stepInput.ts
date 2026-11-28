const DOWN = new Set(["ArrowDown", "PageDown", " "]);
const UP = new Set(["ArrowUp", "PageUp"]);

type StepOptions = { wheelGap: number; swipe: number };

// Turns the wheel, a swipe or an arrow key into single steps (1: on, -1:
// back) while `active()`. A wheel gesture gives one step: the next one needs
// the wheel to have been quiet for `wheelGap` ms first, so a trackpad's
// coasting does not run on through the steps. Returns the cleanup.
export function listenSteps(active: () => boolean, onStep: (dir: 1 | -1) => void, { wheelGap, swipe }: StepOptions) {
  let last = -Infinity;
  let armed = true;
  let startY = 0;
  let swiped = false;

  const wheel = (e: WheelEvent) => {
    if (e.timeStamp - last > wheelGap) armed = true;
    last = e.timeStamp;
    if (!active() || !armed || e.deltaY === 0) return;
    armed = false;
    onStep(e.deltaY > 0 ? 1 : -1);
  };
  const touchStart = (e: TouchEvent) => {
    startY = e.touches[0].clientY;
    swiped = false;
  };
  const touchMove = (e: TouchEvent) => {
    const dy = startY - e.touches[0].clientY;
    if (!active() || swiped || Math.abs(dy) < swipe) return;
    swiped = true;
    onStep(dy > 0 ? 1 : -1);
  };
  const key = (e: KeyboardEvent) => {
    const dir = DOWN.has(e.key) && !e.shiftKey ? 1 : UP.has(e.key) || (e.key === " " && e.shiftKey) ? -1 : 0;
    if (!active() || !dir) return;
    e.preventDefault();
    onStep(dir);
  };

  addEventListener("wheel", wheel, { passive: true });
  addEventListener("touchstart", touchStart, { passive: true });
  addEventListener("touchmove", touchMove, { passive: true });
  addEventListener("keydown", key);
  return () => {
    removeEventListener("wheel", wheel);
    removeEventListener("touchstart", touchStart);
    removeEventListener("touchmove", touchMove);
    removeEventListener("keydown", key);
  };
}
