import Image from "next/image";
import type { RefObject } from "react";
import Chars from "@/components/ui/Chars";
import { TRANSITION_FOG } from "@/lib/transition";

// A band of fog across the screen: clear at its top, bone at its bottom; the
// other way up when flipped. Its picture only once `loaded`.
function Band({ src, aspect, flip = false, loaded }: { src: string; aspect: number; flip?: boolean; loaded: boolean }) {
  return (
    <div className={`relative w-full ${flip ? "-scale-y-100" : ""}`} style={{ aspectRatio: aspect }}>
      {loaded && <Image src={src} alt="" fill sizes="100vw" loading="eager" className="object-cover object-bottom" />}
    </div>
  );
}

// The page transition's overlay, over everything (the header and the menu
// too), unseen until it plays (usePageTransition). For each fog layer a sheet
// below the screen: its band, a screen of bone, its band upside down. Over
// them the name of the page, set as the inner pages' titles; each word
// clipped to its own line, so its letters can rise from under it whatever
// line it wraps to. A plain bone layer for the reduced-motion fade. Hidden
// from screen readers: the page's name is announced once it is shown.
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
    <div ref={root} aria-hidden className="pointer-events-none invisible fixed inset-0 z-50 overflow-hidden">
      <div data-fade className="absolute inset-0 bg-bone opacity-0" />
      {TRANSITION_FOG.map(({ src, aspect }) => (
        <div key={src} data-sheet className="absolute inset-x-0 top-full">
          <Band src={src} aspect={aspect} loaded={loaded} />
          <div className="h-lvh bg-bone" />
          <Band src={src} aspect={aspect} loaded={loaded} flip />
        </div>
      ))}
      <p
        data-name
        className="absolute inset-0 flex items-center justify-center px-8 text-center font-zodiak text-5xl leading-none font-normal text-obsidian lg:text-[7vw]"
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
    </div>
  );
}
