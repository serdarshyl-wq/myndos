import { useCallback, useMemo, useRef, type RefObject } from "react";
import gsap from "gsap";
import { flyinSource } from "@/lib/flyin";
import { FLYIN } from "@/lib/villaZoom";

// The fly-in film over the site plan ([data-flyin], lib/villaZoom). Nothing of
// it loads with the page: prime() (a plot or card hovered or touched) gives it
// its source. play() fades it in over the moved-in plan and plays it once,
// resolving when the panel should open; hide() fades it out and rewinds.
export function useFlyin(plan: RefObject<HTMLElement | null>) {
  const ready = useRef(false);
  const shown = useRef(false);

  const film = useCallback(() => plan.current?.querySelector<HTMLVideoElement>("[data-flyin]") ?? null, [plan]);

  const prime = useCallback(() => {
    const video = film();
    if (!video || video.src) return;
    video.addEventListener("canplay", () => (ready.current = true), { once: true });
    video.poster = FLYIN.poster;
    video.src = flyinSource();
    video.load();
  }, [film]);

  // Not playable yet: no wait, the panel opens straight away.
  const play = useCallback(async () => {
    const video = film();
    if (!video || !ready.current) return;
    shown.current = true;
    video.currentTime = 0;
    await gsap.to(video, { autoAlpha: 1, duration: FLYIN.fade, ease: "none" });
    const started = await video.play().then(
      () => true,
      () => false,
    );
    if (!started) return;
    // Checked each frame, not on timeupdate (a few times a second).
    await new Promise<void>((done) => {
      const check = () => {
        if (video.ended || video.paused || video.currentTime >= FLYIN.panelAt * video.duration) done();
        else requestAnimationFrame(check);
      };
      check();
    });
  }, [film]);

  const hide = useCallback(async () => {
    const video = film();
    if (!video || !shown.current) return;
    shown.current = false;
    await gsap.to(video, { autoAlpha: 0, duration: FLYIN.fade, ease: "none" });
    video.pause();
    video.currentTime = 0;
  }, [film]);

  return useMemo(() => ({ prime, play, hide }), [prime, play, hide]);
}
