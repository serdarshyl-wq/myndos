import gsap from "gsap";
import { STACKED } from "@/lib/constants";
import { WHY_COLUMN_LEFT, WHY_DETAIL, WHY_SLIDER, WHY_STACKED } from "@/lib/why";

// Where each card of Section 5's slider is at each step. Step 0 is the full
// screen; step n shows slide n - 1 in the big card.
export type Place = "full" | "big" | "prev" | "next" | "above" | "below";

export function placeOf(card: number, step: number): Place {
  if (step === 0) return card === 0 ? "full" : "below";
  const d = card - (step - 1);
  if (d === 0) return "big";
  if (d === -1) return "prev";
  if (d < -1) return "above";
  return d === 1 ? "next" : "below";
}

// The stacked layout of the mobile layout, in px: the gutter, the big card's
// height, the top of the small cards' row and their width.
export type Stacked = { edge: number; big: number; row: number; small: number };

// The stage the cards are placed on: its width and height, and on an upright
// phone its stacked layout.
export type Stage = { w: number; h: number; stacked?: Stacked };

const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
const smallHeight = (width: number) => width / WHY_SLIDER.small.aspect;

// Measures the stage and places the details (every slide's in the same place).
// Desktop, and a phone on its side: their column beside the big card.
// Mobile layout, on the free screen (`free`: 100svh tall, a gutter in from
// each side): the small cards' row at its bottom (their width a share of the
// screen's, held to a share of its height on a screen on its side), the
// details above it, as tall as the tallest of them (laid across first, to be
// measured), and the big card above those, taking the height that is left.
export function layOut(root: HTMLElement, free: HTMLElement, details: HTMLElement[]): Stage {
  const { clientWidth: w, clientHeight: h } = root;
  if (!matchMedia(STACKED).matches) {
    gsap.set(details, { left: WHY_COLUMN_LEFT, width: WHY_DETAIL.width, clearProps: "top,bottom" });
    return { w, h };
  }
  gsap.set(details, { left: free.offsetLeft, width: free.offsetWidth, top: 0, bottom: "auto" });
  const edge = free.offsetLeft;
  const gap = WHY_STACKED.gap * rem();
  const small = Math.min(WHY_STACKED.small * w, WHY_STACKED.smallMax * free.offsetHeight * WHY_SLIDER.small.aspect);
  const row = free.offsetHeight - edge - smallHeight(small);
  const top = row - gap - Math.max(...details.map((d) => d.offsetHeight));
  gsap.set(details, { top });
  return { w, h, stacked: { edge, big: top - gap - edge, row, small } };
}

// A place as a box on the stage, in px.
export function boxOf(place: Place, { w, h, stacked }: Stage) {
  if (place === "full") return { left: 0, top: 0, width: w, height: h, borderRadius: 0 };
  if (stacked) return stackedBox(place, w, stacked);

  const { big, small } = WHY_SLIDER;
  const inset = big.inset * rem();
  const width = small.width * w;
  const height = smallHeight(width);
  const card = (left: number, top: number) => ({ left, top, width, height, borderRadius: small.radius });
  const prev = (big.left - small.gap - small.width) * w;
  const next = (big.left + big.width + small.gap) * w;

  switch (place) {
    case "big":
      return { left: big.left * w, top: inset, width: big.width * w, height: h - 2 * inset, borderRadius: big.radius };
    case "prev":
      return card(prev, inset);
    case "above":
      return card(prev, -height - inset);
    case "next":
      return card(next, h - inset - height);
    case "below":
      return card(next, h + inset);
  }
}

// Upright phone: the big card across the top; the small ones in the bottom
// row, the slide before at the left, the one after at the right; those still
// to come wait off the right edge, those gone off the left one.
function stackedBox(place: Exclude<Place, "full">, w: number, { edge, big, row, small: width }: Stacked) {
  const { radius } = WHY_STACKED;
  const card = (left: number) => ({ left, top: row, width, height: smallHeight(width), borderRadius: radius.small });

  switch (place) {
    case "big":
      return { left: edge, top: edge, width: w - 2 * edge, height: big, borderRadius: radius.big };
    case "prev":
      return card(edge);
    case "above":
      return card(-width - edge);
    case "next":
      return card(w - edge - width);
    case "below":
      return card(w + edge);
  }
}
