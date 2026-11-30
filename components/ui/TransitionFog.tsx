import Image from "next/image";
import type { CSSProperties, RefObject } from "react";
import Chars from "@/components/ui/Chars";
import { FOG_STEP, TRANSITION_FOG } from "@/lib/transition";

// Enough bands to fill a layer's body (160 % of the screen) on any screen.
const BODY_BANDS = 6;
// A band's height: the full width of the screen, but never under 60 % of its
// height, so on a phone the clouds keep their size (the band then runs past
// both sides) instead of shrinking into thin stripes.
const bandHeight = (aspect: number) => `max(${100 / aspect}vw, 60lvh)`;
// The folds in a body fade out over its last fifth of a screen, so where the
// body is cut off there is only plain bone, never a fold ending in a line.
const FOLDS_FADE: CSSProperties = { maskImage: "linear-gradient(to bottom, #000 calc(100% - 20lvh), transparent)" };

// A band of cloud across the screen (bandHeight): clear at its top, bone at
// its bottom; the other way up when flipped, left to right when mirrored. Its
// picture only once `loaded`.
function Band({
  src,
  aspect,
  loaded,
  flip = false,
  mirror = false,
  style,
}: {
  src: string;
  aspect: number;
  loaded: boolean;
  flip?: boolean;
  mirror?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`relative shrink-0 ${flip ? "-scale-y-100" : ""} ${mirror ? "-scale-x-100" : ""}`}
      style={{ height: bandHeight(aspect), aspectRatio: aspect, ...style }}
    >
      {loaded && (
        <Image
          src={src}
          alt=""
          fill
          sizes={`max(100vw, ${60 * aspect}vh)`}
          loading="eager"
          className="object-cover object-bottom"
        />
      )}
    </div>
  );
}

// The name of the page, set as the inner pages' titles; each word clipped to
// its own line, so its letters can rise from under it whatever line it wraps
// to. It rides in the front layer, where playTransition places it.
function PageName({ name }: { name: string }) {
  return (
    <p
      data-name
      className="absolute inset-x-0 top-0 flex justify-center px-8 text-center font-zodiak text-5xl leading-none font-normal text-obsidian lg:text-[7vw]"
    >
      <span>
        {name.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="-my-[0.15em] inline-block py-[0.15em] [clip-path:inset(0_-0.5em)]">
              <Chars text={word} name="page-name" below />
            </span>
          </span>
        ))}
      </span>
    </p>
  );
}

// The page transition's overlay, over everything (the header and the menu
// too), clear while it rests (its clouds wait below the screen, its bone
// layer is transparent) and moved by playTransition. For each cloud layer a
// sheet below the screen: its band (the bank's top edge); a body of bone 160 %
// of the screen long ([data-body]) with the band again and again down it
// (each FOG_STEP of a band below the one before, every other one mirrored,
// fading out before the body ends), so the folds of the cloud fill the
// screen; then the band upside down (the bank's bottom edge), its solid top
// over the body's end. The name
// rides in the front layer. Each sheet is clipped to the screen's width (the
// bands of a phone run past it): what the browser moves stays small. A plain
// bone layer for the reduced-motion fade.
// Hidden from screen readers: the page's name is announced once it is shown.
export default function TransitionFog({
  root,
  name,
  loaded,
}: {
  root: RefObject<HTMLDivElement | null>;
  name: string;
  loaded: boolean;
}) {
  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div data-fade className="absolute inset-0 bg-bone opacity-0" />
      {TRANSITION_FOG.map(({ src, aspect }, layer) => {
        const band = (share: number) => `calc(${-share} * ${bandHeight(aspect)})`;
        return (
          <div key={src} data-sheet className="absolute inset-x-0 top-full flex flex-col items-center overflow-hidden">
            <Band src={src} aspect={aspect} loaded={loaded} />
            <div data-body className="h-[160lvh] w-full bg-bone">
              <div className="flex h-full flex-col items-center overflow-hidden" style={FOLDS_FADE}>
                {Array.from({ length: BODY_BANDS }, (_, k) => (
                  <Band
                    key={k}
                    src={src}
                    aspect={aspect}
                    loaded={loaded}
                    mirror={k % 2 === 0}
                    style={{ marginTop: band(k ? 1 - FOG_STEP : FOG_STEP / 2) }}
                  />
                ))}
              </div>
            </div>
            <Band src={src} aspect={aspect} loaded={loaded} flip style={{ marginTop: band(0.06) }} />
            {layer === TRANSITION_FOG.length - 1 && <PageName name={name} />}
          </div>
        );
      })}
    </div>
  );
}
