"use client";

// Client: next/image's loader (lib/imageLoader.ts) is a client module.
import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import cuts from "@/lib/imageCuts.json";
import colors from "@/lib/imageColors.json";

// An empty, transparent GIF: the <img> shows its colour until its picture
// comes (and never its alt text as a broken picture would).
const EMPTY = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const COLORS: Record<string, string> = colors;

// Upright phones take the picture's portrait cut (scripts/portrait-cuts.mjs)
// where the screen's shape keeps its box no wider than the cut: `screen` for
// a box as large as the screen, `card` for Surroundings' photograph card.
// Upright tablets, phones on their side and the desktop keep the srcset.
const PHONE_CUT_MEDIA = {
  screen: "(orientation: portrait) and (width < 48rem) and (max-aspect-ratio: 3/5)",
  card: "(orientation: portrait) and (width < 48rem) and (max-aspect-ratio: 9/16)",
};
type PhoneCut = keyof typeof PHONE_CUT_MEDIA;
const CUTS: Record<string, Partial<Record<PhoneCut, string>>> = cuts;

// A picture below the first screen, filling its box: in the HTML without its
// file, on the picture's own colour (scripts/image-colors.mjs; none for the
// transparent fog); the image queue (lib/imageQueue.ts) gives it its srcset
// in turn, `early` ones while the intro still plays (About's, on the first
// screen after the hero). <noscript> holds the whole picture for a visit
// without script.
export default function QueuedImage({
  src,
  alt,
  sizes,
  className,
  phoneCut,
  early,
  attrs,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  phoneCut?: PhoneCut;
  early?: boolean;
  attrs?: Record<`data-${string}`, string>; // hooks for a parent's animations
}) {
  const { props } = getImageProps({ src, alt, sizes, fill: true, className });
  const { srcSet, style, ...img } = props;
  const ground: CSSProperties = { ...style, backgroundColor: COLORS[src] };
  const cut = phoneCut && CUTS[src]?.[phoneCut];
  const media = phoneCut && PHONE_CUT_MEDIA[phoneCut];
  const queue = early ? "early" : "";

  const waiting = (
    // The srcset is next/image's own (getImageProps), handed over later.
    // eslint-disable-next-line @next/next/no-img-element
    <img {...img} {...attrs} src={EMPTY} alt={alt} data-queue={queue} data-srcset={srcSet} style={ground} />
  );
  // eslint-disable-next-line @next/next/no-img-element
  const whole = <img {...props} alt={alt} />;

  return (
    <>
      {cut ? (
        <picture>
          <source media={media} data-queue={queue} data-srcset={cut} />
          {waiting}
        </picture>
      ) : (
        waiting
      )}
      <noscript>
        {cut ? (
          <picture>
            <source media={media} srcSet={cut} />
            {whole}
          </picture>
        ) : (
          whole
        )}
      </noscript>
    </>
  );
}
