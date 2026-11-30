import { isScrollLocked } from "@/lib/scroll";

// The scroll animations of the sections below the first screen are not set up
// with the page's first render (on a phone that was one ~0.5 s task).
// While the intro plays (the scroll is locked) they go one at a time, each in
// a task of its own, so the intro keeps its frames. A setup that pins makes
// ScrollTrigger measure the whole page in the next frame, so the next one
// waits a frame more and the two never share one; the last pin's measuring
// covers everything set up before it, and what comes after measures itself.
// Without the intro (a reload, a page coming in under the transition's fog)
// nothing moves yet: the rest go at once, so they are in before the first
// scroll. Used through hooks/useLateGSAP.
const queue: (() => void)[] = [];
let running = false;

// After two frames: the one ScrollTrigger may measure in, then this one.
const later = (run: () => void) =>
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(run)));

function next() {
  if (isScrollLocked()) queue.shift()?.();
  else for (const run of queue.splice(0)) run();
  if (queue.length) later(next);
  else running = false;
}

// Queues a setup; the returned function takes it out again if it has not run.
export function queueSetup(run: () => void) {
  queue.push(run);
  if (!running) {
    running = true;
    later(next);
  }
  return () => {
    const i = queue.indexOf(run);
    if (i >= 0) queue.splice(i, 1);
  };
}

// True while setups are still to run: the page's height changes meanwhile are
// their pins', which ScrollTrigger measures itself.
export const settingUp = () => running;
