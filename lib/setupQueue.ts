// The scroll animations of the sections below the first screen are not set up
// all at once with the page's first render (on a phone that was one ~0.5 s
// task in the middle of the intro): each waits its turn and runs in a task of
// its own. A setup that pins makes ScrollTrigger measure the whole page in the
// next frame, so the next setup waits a frame more and the two never share
// one. The last pin's measuring covers everything set up before it; what is
// set up after measures itself. Used through hooks/useLateGSAP.
const queue: (() => void)[] = [];
let running = false;

// After two frames: the one ScrollTrigger may measure in, then this one.
const later = (run: () => void) =>
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(run)));

function next() {
  const run = queue.shift();
  if (!run) {
    running = false;
    return;
  }
  run();
  later(next);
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
