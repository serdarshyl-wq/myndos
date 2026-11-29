"use client";

import { useState } from "react";
import Image from "next/image";
import PlotCloseup from "@/components/ui/PlotCloseup";
import { ROW_VIEW, VILLA_PICTURES, viewCaption } from "@/lib/villaSplit";

const PLOT = "plot"; // the plot-on-the-plan layer; the others are picture files

// The villa's pictures at the top of its panel: a large one, panel-wide at
// 16:9, and a strip of small ones under it (the smallest copies). First the
// view from the villa's row (captioned with its height), then where its plot
// lies on the site plan, then the house and its rooms. The large picture
// changes only when what it shows changes: picking another, or stepping to a
// villa on another row while the view is up. A new one is fetched and
// crossfaded in once loaded, the one before staying until then; once loaded
// it stays mounted. Nothing loads before the panel opens.
export default function VillaGallery({ id, row }: { id: number; row: number }) {
  const items = [
    { key: "view", layer: ROW_VIEW[row], label: "the view", alt: viewCaption(row) },
    { key: PLOT, layer: PLOT, label: "the plot on the site plan", alt: `Villa ${id} on the site plan` },
    ...VILLA_PICTURES.map(({ src, label, alt }) => ({ key: src, layer: src, label, alt })),
  ];
  const [wanted, setWanted] = useState("view");
  const [loaded, setLoaded] = useState([PLOT]);
  const [shown, setShown] = useState<string | null>(null);
  const layer = items.find(({ key }) => key === wanted)!.layer;
  // Loaded: show it; else keep what was shown until it is.
  if (loaded.includes(layer) && shown !== layer) setShown(layer);
  const display = loaded.includes(layer) ? layer : shown;
  const pictures = [...new Set([...loaded, layer])].filter((name) => name !== PLOT);
  const viewRow = Object.keys(ROW_VIEW).find((key) => ROW_VIEW[Number(key)] === display);
  const alt = (name: string) => (name === display ? items.find((item) => item.layer === name)?.alt : undefined);
  const fade = (name: string) =>
    `transition-opacity duration-500 ${name === display ? "opacity-100" : "opacity-0"}`;

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden bg-obsidian/10">
        <div role="img" aria-label={alt(PLOT)} aria-hidden={display !== PLOT} className={`absolute inset-0 ${fade(PLOT)}`}>
          <PlotCloseup id={id} />
        </div>
        {pictures.map((src) => (
          <Image
            key={src}
            src={src}
            alt={alt(src) ?? ""}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            onLoad={() => setLoaded((list) => (list.includes(src) ? list : [...list, src]))}
            className={`object-cover ${fade(src)}`}
          />
        ))}
      </div>
      <p
        aria-hidden={!viewRow}
        className={`mt-3 px-8 font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase transition-opacity duration-500 ${viewRow ? "" : "opacity-0"}`}
      >
        {viewCaption(viewRow ? Number(viewRow) : row)}
      </p>
      <ul className="mt-4 grid grid-cols-7 gap-2 px-8">
        {items.map(({ key, layer: name, label }) => (
          <li key={key}>
            <button
              type="button"
              aria-label={`Show ${label}`}
              aria-pressed={key === wanted}
              onClick={() => setWanted(key)}
              className="group relative block aspect-video w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
            >
              <span
                className={`absolute inset-0 transition-opacity duration-300 ${key === wanted ? "" : "opacity-50 group-hover:opacity-100"}`}
              >
                {name === PLOT ? (
                  <PlotCloseup id={id} />
                ) : (
                  <Image src={name} alt="" fill sizes="(min-width: 1024px) 6vw, 14vw" className="object-cover" />
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
