import { WHY_SLIDER } from "@/lib/why";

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

// A place as a box on a stage of width w and height h, in px.
export function boxOf(place: Place, w: number, h: number) {
  const { big, small } = WHY_SLIDER;
  const inset = big.inset * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const width = small.width * w;
  const height = width / small.aspect;
  const card = (left: number, top: number) => ({ left, top, width, height, borderRadius: small.radius });
  const prev = (big.left - small.gap - small.width) * w;
  const next = (big.left + big.width + small.gap) * w;

  switch (place) {
    case "full":
      return { left: 0, top: 0, width: w, height: h, borderRadius: 0 };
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
