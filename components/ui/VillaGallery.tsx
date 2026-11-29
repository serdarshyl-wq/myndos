"use client";

import { useState } from "react";
import Image from "next/image";
import { VILLA_PICTURES } from "@/lib/villaSplit";

// The villa's pictures at the top of its panel: a large one, panel-wide at
// 16:9 (the original file), and a strip of small ones under it (Next's small
// copies, so opening the panel stays light). Picking one fetches its large
// picture and crossfades to it once loaded; the one before stays until then.
// Nothing loads before the panel opens. A large picture, once fetched, stays
// mounted, so going back to it fades at once.
export default function VillaGallery() {
  const [wanted, setWanted] = useState(0);
  const [shown, setShown] = useState(0);
  const [mounted, setMounted] = useState([0]);
  const pick = (index: number) => {
    setWanted(index);
    if (mounted.includes(index)) setShown(index);
    else setMounted([...mounted, index]);
  };
  const loaded = (index: number) => {
    if (index === wanted) setShown(index);
  };

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden bg-obsidian/10">
        {mounted.map((index) => (
          <Image
            key={VILLA_PICTURES[index].src}
            src={VILLA_PICTURES[index].src}
            alt={index === shown ? VILLA_PICTURES[index].alt : ""}
            fill
            unoptimized
            sizes="45vw"
            onLoad={() => loaded(index)}
            className={`object-cover transition-opacity duration-500 ${index === shown ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-6 gap-2 px-8">
        {VILLA_PICTURES.map(({ src, label }, index) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`Show ${label}`}
              aria-pressed={index === wanted}
              onClick={() => pick(index)}
              className="group relative block aspect-video w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="240px"
                className={`object-cover transition-opacity duration-300 ${index === wanted ? "" : "opacity-50 group-hover:opacity-100"}`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
