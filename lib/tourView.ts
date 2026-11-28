// What the tour shows at the current scroll position. The scroll timeline
// writes it; the 3D scene, which loads later or not at all, reads it.
export type TourView = {
  travel: number; // along the stops: 0 is the first stop, 1 the second, ...
  dive: number; // at a stop with a room: 0 at the stop, 1 with its glass filling the screen
  room: number; // 0 outside, 1 with the room over the whole screen, pushed in
};

type Listener = (view: TourView) => void;

const view: TourView = { travel: 0, dive: 0, room: 0 };
let listener: Listener | null = null;

export function setTourView(next: TourView) {
  if (next.travel === view.travel && next.dive === view.dive && next.room === view.room) return;
  Object.assign(view, next);
  listener?.(view);
}

// The listener is called at once with the current view: a scene that becomes
// ready mid-tour starts where the scroll already is.
export function onTourView(next: Listener | null) {
  listener = next;
  next?.(view);
}
