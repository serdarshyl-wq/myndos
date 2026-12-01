// The Location map's routes: each drawn as a line from Gümüşlük outwards
// (left to right) over `duration` seconds, `stagger` apart. Beside the
// distances they start with their numbers (useRouteDraw: the same trigger as
// CountUp's). Where the map stands above them (`stacked`, below lg) they start
// once the map's top is `mapStart` down the screen: cued by the first number,
// they began only as the map was leaving.
export const ROUTE_MOTION = {
  duration: 2,
  ease: "power2.inOut",
  stagger: 0.35,
  stacked: "(width < 64rem)",
  mapStart: "top 75%",
};
