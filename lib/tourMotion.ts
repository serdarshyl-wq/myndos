import gsap from "gsap";
import { WAVE_EASE } from "@/lib/constants";
import { TOUR_IMAGES, TOUR_PATH, TOUR_TEXT, TOUR_TIMING, type tourSchedule } from "@/lib/tour";
import type { TourView } from "@/lib/tourView";

// The parts of Section 3's pinned timeline (useTourIntro) that differ between
// its two modes (lib/tourMode.ts). Positions are in screens of scroll.

// The 3D tour: the opening photograph gives way to the scene, then the camera
// rests at every stop and travels to the next in between; at a stop with a
// room it flies straight to the glass, stays inside, and backs out again. The
// timeline only moves three numbers (lib/tourView); the scene follows them.
export function addCameraTour(
  timeline: gsap.core.Timeline,
  stops: ReturnType<typeof tourSchedule>["stops"],
  view: TourView,
  hero: Element[],
) {
  const { leg, travelEase, dive, room, back, roomEase, heroOut } = TOUR_TIMING;
  const last = stops.length - 1;
  timeline.fromTo(hero, { "--tour-hero-out": 0 }, { "--tour-hero-out": 1, duration: heroOut }, stops[0].depart - heroOut);

  stops.forEach(({ arrive, inside, out, depart }, i) => {
    if (TOUR_PATH[i].room) {
      timeline
        .to(view, { dive: 1, ease: roomEase, duration: dive }, arrive)
        .to(view, { room: 1, ease: roomEase, duration: room }, inside);
      // Out again (not at the last stop, where the tour ends inside): the push
      // unwinds as the camera backs away.
      if (i < last) {
        timeline
          .to(view, { room: 0, ease: roomEase, duration: back }, out)
          .to(view, { dive: 0, ease: roomEase, duration: back }, out);
      }
    }
    if (i < last) timeline.to(view, { travel: i + 1, ease: travelEase, duration: leg }, depart);
  });
}

// A stop's photograph, shown (under the one before) and decoded ahead, off
// the main thread: decoded only as it first shows, it stalled a phone for a
// frame or two. The file is in already: the image queue fetches every stop's
// before the section is reached (lib/imageQueue.ts).
const ready = (image: HTMLElement) => {
  if (!image.hidden) return;
  image.hidden = false;
  void image.querySelector("img")?.decode().catch(() => {});
};

// The image tour: each stop's photograph (images[k] is stop k + 1's) fades in
// over the one before while settling from a zoom, stronger into a room behind
// glass; the one before is then hidden. Each is made ready once the stop
// before it begins.
export function addImageTour(
  timeline: gsap.core.Timeline,
  stops: { arrive: number }[],
  images: HTMLElement[],
) {
  const { fade, zoom, zoomInside, ease } = TOUR_IMAGES;
  images.forEach((image, k) => {
    const i = k + 1;
    const from = stops[i].arrive - fade;
    const ahead = i === 1 ? 0 : stops[i - 1].arrive - fade;
    timeline
      .call(() => ready(image), undefined, ahead)
      .fromTo(image, { autoAlpha: 0 }, { autoAlpha: 1, duration: fade }, from)
      .fromTo(
        image,
        { scale: TOUR_PATH[i].room?.window ? zoomInside : zoom },
        { scale: 1, ease, duration: fade },
        from,
      );
    if (k > 0) timeline.set(images[k - 1], { autoAlpha: 0 }, stops[i].arrive);
  });
}

// A stop's text as a paused timeline, played in time: the title in the intro
// logo's letter wave, and the short text rising out of its own row, from
// mid-title or, `together`, alongside the whole title (the image tour).
// Played to open it, reversed (faster: TOUR_TEXT.close) to close it.
export function stopReveal(block: HTMLElement, together: boolean) {
  const { open, textEase } = TOUR_TEXT;
  const chars = block.querySelectorAll("[data-char]");
  const text = block.querySelector('[data-tour="stop-text"]');
  const reveal = gsap.timeline({ paused: true }).fromTo(
    chars,
    { y: 0, yPercent: 110 },
    {
      yPercent: 0,
      ease: WAVE_EASE,
      duration: open.letter,
      stagger: (open.title - open.letter) / Math.max(chars.length - 1, 1),
      // 2D moves: with 3D ones every rising letter became a compositor layer
      // of its own, too many for a phone's GPU (as in About).
      force3D: false,
    },
    0,
  );
  if (text) {
    reveal.fromTo(
      text,
      { y: 0, yPercent: 100 },
      { yPercent: 0, ease: textEase, duration: together ? open.title : open.text },
      together ? 0 : open.title - open.text * 0.5,
    );
  }
  return reveal;
}

// The image tour's stop texts, one on screen at a time and none cut short:
// show(i) as the scroll reaches stop i, hide(i) as it leaves. A text still
// opening when the scroll moves on finishes first, then closes; the next one
// opens once it has gone. Scrolling through several stops at once, only the
// last one's opens.
export function oneText(texts: gsap.core.Timeline[]) {
  let wanted = -1;
  let shown = -1;
  const update = () => {
    if (shown < 0) {
      if (wanted < 0) return;
      shown = wanted;
    }
    const text = texts[shown];
    if (shown === wanted) text.timeScale(1).play();
    else if (text.progress() === 1) text.timeScale(TOUR_TEXT.close).reverse();
  };
  texts.forEach((text, i) =>
    text.eventCallback("onComplete", update).eventCallback("onReverseComplete", () => {
      if (shown === i) shown = -1;
      update();
    }),
  );
  return {
    show: (i: number) => {
      wanted = i;
      update();
    },
    hide: (i: number) => {
      if (wanted !== i) return;
      wanted = -1;
      update();
    },
  };
}
