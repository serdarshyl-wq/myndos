// CountUp (components/ui/CountUp.tsx): every digit of a figure rolls into
// place, the first time the figure is a little way onto the screen (`start`,
// a ScrollTrigger position). Each digit runs through the `run` digits up to
// its own, each one coming up from below as the one before leaves through the
// top, from an empty place; the digits start one after the other, left to
// right (`stagger` s apart), as the site's letters do.
export const COUNT_UP = { run: 4, duration: 1.4, ease: "power3.out", stagger: 0.06, start: "top 90%" };
