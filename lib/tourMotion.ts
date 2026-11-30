import { TOUR_IMAGES, TOUR_PATH, TOUR_TIMING, type tourSchedule } from "@/lib/tour";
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

// A stop's photograph, fetched and decoded ahead (off the main thread):
// decoded only as it first shows, it stalled a phone for a frame or two.
const ready = (image: HTMLElement) => {
  if (!image.hidden) return;
  image.hidden = false;
  void image.querySelector("img")?.decode().catch(() => {});
};

// The image tour: each stop's photograph (images[k] is stop k + 1's) fades in
// over the one before while settling from a zoom, stronger into a room behind
// glass; the one before is then hidden. Each is made ready once the stop
// before it begins, so only the next one loads ahead.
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
