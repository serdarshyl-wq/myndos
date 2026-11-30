import { cloudAt, cloudEase, TRANSITION } from "@/lib/transition";

const ms = (s: number) => s * 1000;

// The overlay put away at once, whatever it was doing.
export function clearTransition(el: HTMLElement) {
  el.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  el.style.pointerEvents = "";
}
const STEPS = 32;
// A sheet's way up as keyframes, following cloudEase.
const rise = (way: number) =>
  Array.from({ length: STEPS + 1 }, (_, k) => ({
    transform: `translateY(${-way * cloudEase(k / STEPS)}px)`,
    offset: k / STEPS,
  }));

// Plays the whole page transition (lib/transition.ts) on its overlay `el`
// (components/ui/TransitionFog.tsx): calls `covered` once the clouds hide the
// screen; if `shown` (the new page) has not come by the time they would
// uncover it, waits there for it; ends with the overlay put away.
// Each [data-sheet] (a cloud layer: its
// band, its body, the band upside down) starts just below the screen and
// runs, in one movement (cloudEase), up across it and out at the top, the
// back layer a little ahead. The screen is hidden from the moment both bodies
// cover it until the first would uncover it; the name, riding in the front
// layer, is placed to pass the middle of the screen halfway through that
// time, its letters rising as it comes. Only transforms. The overlay takes
// clicks (and so holds the page still) only while it plays. Reduced motion: a
// fade through bone ([data-fade]) instead.
// The browser's own animations (not GSAP) on purpose: it runs them on its
// compositor, so the clouds keep moving while the new page is built under
// them, which holds up the page's script for tens of milliseconds; an
// animation driven from script stalls there and jumps.
export async function playTransition(el: HTMLElement, reduced: boolean, covered: () => void, shown: Promise<unknown>) {
  const { duration, lead, nameBefore, name, nameSpread, nameEase, fade } = TRANSITION;
  let ready = false;
  shown.then(() => (ready = true));
  const playing: Animation[] = [];
  // Not shown yet: everything stops where it is until it is.
  const hold = async () => {
    if (ready) return;
    playing.forEach((animation) => animation.pause());
    await shown;
    playing.forEach((animation) => animation.play());
  };
  // Never shown or hidden as a whole: while it rests its clouds wait below
  // the screen and its bone is clear. (Shown through `visibility`, Chrome at
  // times kept the clouds hidden: an element with an animation of its own may
  // not take a change its parent passes down.) It only takes the clicks.
  const put = (on: boolean) => {
    el.style.pointerEvents = on ? "auto" : "";
  };
  // Calls `then` when the clouds' own clock reaches `at` s, so it keeps
  // step with them however busy the page is.
  const when = (at: number, then: () => void) => {
    const marker = el.animate(null, { duration: ms(at) });
    playing.push(marker);
    marker.finished.then(then, () => {});
  };
  put(true);

  if (reduced) {
    const layer = el.querySelector<HTMLElement>("[data-fade]")!;
    const step = (from: number, to: number) =>
      layer.animate([{ opacity: from }, { opacity: to }], { duration: ms(fade), fill: "forwards" });
    const fadeIn = step(0, 1);
    await fadeIn.finished;
    covered();
    await shown;
    await step(1, 0).finished;
    put(false);
    layer.getAnimations().forEach((animation) => animation.cancel());
    fadeIn.cancel();
    return;
  }

  const screen = el.clientHeight;
  const run = duration - lead;
  const sheets = [...el.querySelectorAll<HTMLElement>("[data-sheet]")];
  // Each sheet's whole way up, and when (s) it starts and stops hiding
  // the screen: its body's top reaching the screen's top, its body's
  // bottom reaching the screen's bottom.
  const spans = sheets.map((sheet, i) => {
    const band = (sheet.firstElementChild as HTMLElement).offsetHeight;
    const body = sheet.querySelector<HTMLElement>("[data-body]")!.offsetHeight;
    const way = screen + sheet.offsetHeight;
    const at = (risen: number) => i * lead + cloudAt(risen / way) * run;
    return { way, from: at(screen + band), to: at(band + body) };
  });
  const start = Math.max(...spans.map((s) => s.from));
  const end = Math.max(start, Math.min(...spans.map((s) => s.to)));
  const middle = (start + end) / 2;

  // The name, in the front sheet: centred on the screen at `middle`.
  const risen = spans.at(-1)!.way * cloudEase((middle - (sheets.length - 1) * lead) / run);
  const nameEl = el.querySelector<HTMLElement>("[data-name]")!;
  nameEl.style.top = `${risen - screen / 2 - nameEl.offsetHeight / 2}px`;
  const letters = [...nameEl.querySelectorAll<HTMLElement>("[data-char='page-name']")];

  sheets.forEach((sheet, i) =>
    playing.push(sheet.animate(rise(spans[i].way), { duration: ms(run), delay: ms(i * lead), fill: "forwards" })),
  );
  letters.forEach((letter, j) =>
    playing.push(
      letter.animate([{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], {
        duration: ms(name),
        delay: ms(Math.max(0, middle - nameBefore) + (j * nameSpread) / Math.max(1, letters.length - 1)),
        easing: nameEase,
        fill: "both",
      }),
    ),
  );
  when(start, covered);
  when(Math.max(start, end - 0.05), hold);

  await Promise.all(playing.map((animation) => animation.finished));
  put(false);
  playing.forEach((animation) => animation.cancel());
}
