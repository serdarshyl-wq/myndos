// Section 3: a photograph of the villa grows to full screen and hands over to
// the 3D villa tour.

// The section's opening picture, at its original resolution. It covers the 3D
// scene until it fades out at the first stop (TOUR_TIMING.heroOut).
export const TOUR_IMAGE = {
  src: "/images/s3_hero.webp",
  alt: "Aerial view of a Myndos villa at golden hour: stone walls, a white upper floor, a roof terrace and an infinity pool on a hillside of olive trees above the sea.",
};

export const TOUR_MARQUEE = {
  text: "MYNDOS VILLAS",
  separator: "—",
  repeat: 4, // per half of the strip; one half must be wider than the screen
};

// The stage pins once it fills the screen. Durations are in screens of scroll.
// The window's size and corners, and the marquee's size: tour.css.
export const TOUR_INTRO = {
  grow: 1, // the window opens to the full screen
  ease: "none",
  marqueeOut: 1, // share of the growth over which the marquee fades
};

// The 3D tour that follows, still pinned. In screens of scroll.
export const TOUR_TIMING = {
  hold: 0.3, // the camera rests this long at a stop without a room
  leg: 1, // travel from one stop to the next
  travelEase: "sine.inOut", // per leg: the camera leaves and arrives gently
  // A stop with a room: the camera flies straight to the glass while the room
  // comes up in the window, stays inside while the picture is pushed into,
  // then backs out. Each of the three starts and ends gently (roomEase).
  dive: 0.6,
  room: 1.3,
  back: 0.8,
  roomEase: "sine.inOut",
  // At the first stop, after its rest, the opening picture fades out over this
  // much scroll, uncovering the 3D scene; only then does the camera set off.
  heroOut: 0.5,
};

type TourStop = {
  camera: string; // a camera stored in the villa file
  // Points the camera passes on its way to this stop, so the path clears
  // walls and railings. Metres, in the frame the cameras are stored in:
  // x along the facade, y up, z towards the sea.
  via?: [number, number, number][];
  // A photograph the camera moves into at this stop; its depth map comes from
  // scripts/depth. With a window, the camera faces it squarely and the
  // photograph shows inside the opening: its size and the height of its
  // centre (same frame, metres) are from docs/interiors.md. Without one, the
  // photograph fades in over the whole view.
  room?: { image: string; depth: string; window?: { width: number; height: number; centre: number } };
};

const room = (name: string, window?: { width: number; height: number; centre: number }) => ({
  image: `/images/${name}.webp`,
  depth: `/images/depth/${name}.png`,
  window,
});

export const TOUR_PATH: TourStop[] = [
  { camera: "cam_tour_start" },
  { camera: "cam_terrace", room: room("s3-pool") },
  { camera: "cam_living", room: room("living_room", { width: 5.2, height: 3, centre: 1.5 }) },
  { camera: "cam_kitchen", room: room("kitchen", { width: 2.4, height: 3, centre: 1.5 }) },
  // Up from in front of the pergola, out over the deck, then in above the
  // glass railing of the upper terrace.
  {
    camera: "cam_bedroom",
    via: [
      [-2.5, 4.6, 5],
      [-7.5, 5.4, 1],
    ],
    room: room("bedroom", { width: 3.8, height: 3, centre: 5.1 }),
  },
  { camera: "cam_rooftop", room: room("s3-rooftop") },
  // Closing: out over the pool and round to the whole villa, then into its
  // photograph, where the tour ends: nothing follows, so the camera stays in.
  { camera: "cam_review_front_left", room: room("s3-final") },
];

// When each stop happens, in screens of scroll from the start of the pin.
// arrive / depart: the camera reaches the stop and sets off for the next one.
// inside / out (room stops): the room fills the screen from one to the other.
// text: when the stop's text starts to open and to close. Outside, it opens
// as the camera arrives and closes as it sets off; at a room it opens once the
// room fills the screen and closes on the way out.
// end: the length of the pin.
export function tourSchedule() {
  const { hold, leg, dive, room, back, heroOut } = TOUR_TIMING;
  let at = TOUR_INTRO.grow;
  const last = TOUR_PATH.length - 1;
  const stops = TOUR_PATH.map((stop, i) => {
    const arrive = at;
    const inside = arrive + dive;
    const out = inside + room;
    // The first stop waits for the opening picture to fade out; the last one
    // does not back out of its room.
    const depart = stop.room
      ? out + (i === last ? 0 : back)
      : arrive + hold + (i === 0 ? heroOut : 0);
    const text = stop.room
      ? { open: inside, close: out }
      : { open: arrive + TOUR_TEXT.settle - TOUR_TEXT.in, close: depart };
    at = depart + (i < last ? leg : 0);
    return { arrive, inside, out, depart, text };
  });
  return { stops, end: at };
}

// The image tour (lib/tourMode.ts): after the window opens, each stop's
// photograph (the 3D tour's room pictures; the opening one first) rests for
// `rest`, then the next one fades in over it for `fade` while it settles from
// a slight zoom; into a room behind glass (a stop with a window) from a
// stronger one, as if stepping in. Screens of scroll: the pin is 5 screens.
export const TOUR_IMAGES = { rest: 0.4, fade: 0.2, zoom: 1.06, zoomInside: 1.15, ease: "power2.out" };

// When each stop happens in the image tour, in screens from the pin's start:
// arrive, its photograph fully in; text as in tourSchedule.
export function tourImageSchedule() {
  const { rest, fade } = TOUR_IMAGES;
  const stops = TOUR_PATH.map((_, i) => {
    const arrive = TOUR_INTRO.grow + i * (rest + fade);
    return { arrive, text: { open: arrive, close: arrive + rest } };
  });
  return { stops, end: stops[stops.length - 1].arrive + rest };
}

// A room picture is pushed into as the scroll goes on: every point grows away
// from the centre, by `far` where the depth map is black and by `near` where
// it is white, which reads as parallax. onDive: the share of that push that
// happens while the camera is still flying to the glass; the rest follows
// inside the room.
export const TOUR_ROOM = { far: 0.03, near: 0.1, onDive: 0.4 };

// Stop texts (lib/constants.ts: TOUR_STOPS), bottom left over the scene.
// Durations are in screens of scroll.
// The stop texts' sizes and places: tour.css.
export const TOUR_TEXT = {
  // Soft dark shadow under the light text, like the hero title's; in em.
  textShadow: "0 0.05em 0.29em rgba(42, 39, 37, 0.45)",
  // Where in the scroll a stop's text opens (screens): `settle` into the
  // stop's rest, less `in`, so it is open about as the camera settles.
  in: 0.25,
  settle: 0.1,
  // Once the scroll reaches that point the text plays over seconds, not scroll:
  open: {
    letter: 0.8, // s, each letter of the title rising
    title: 1.2, // s, the whole wave across the title
    text: 0.9, // s, the short text rising out of its row (starts mid-title)
  },
  close: 1.6, // closing runs the opening backwards, this many times faster
  textEase: "sine.out",
};

// The skip button: it appears as the tour starts and goes at its last stop;
// a press scrolls to the final frame over `duration` seconds.
export const TOUR_SKIP = {
  label: "Skip tour",
  duration: 1.5, // s
  fade: 0.2, // screens of scroll over which it appears and goes
};

export const TOUR_SCENE = {
  // Screens before the stage at which three.js and the files start loading,
  // if the visitor has not moved yet (TOUR_FIRST_MOVES).
  loadAhead: 2,
  fade: 0.8, // s, the canvas fading in over the render once its first frame is drawn
};
// The visitor's first move of any of these starts the 3D tour's loading.
export const TOUR_FIRST_MOVES = ["pointermove", "wheel", "keydown", "scroll"] as const;
