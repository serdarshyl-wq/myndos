// The light diagram's scroll motion: while the diagram's top rises from
// `start` to `end` down the screen (shares of its height), the sun travels its
// arc to the golden-hour azimuth and the rays strengthen from `faint` to
// full; the azimuth label comes in over the last `label` share of the way.
export const LIGHT_MOTION = { start: 0.8, end: 0.2, faint: 0.12, label: 0.25 };
