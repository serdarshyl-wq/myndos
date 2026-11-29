import Image from "next/image";
import { ARCHITECTURE_IMAGE, ARCHITECTURE_TEXT, BODY } from "@/lib/architecture";

// The Architecture page's opening: a large title, its sentence, and the stone
// and pergola photograph across the page. The photograph is the page's
// largest paint: fetched first, never hidden waiting for script.
export default function ArchitectureIntro() {
  return (
    <header className="px-8 pt-28 text-obsidian">
      <h1 className="font-zodiak text-5xl leading-none font-normal lg:text-[7vw]">Architecture</h1>
      <p className={`mt-6 max-w-xl lg:max-w-[36vw] ${BODY}`}>{ARCHITECTURE_TEXT.intro}</p>
      <div className="relative mt-10 aspect-video overflow-hidden rounded-[2rem]">
        <Image
          src={ARCHITECTURE_IMAGE.src}
          alt={ARCHITECTURE_IMAGE.alt}
          fill
          preload
          fetchPriority="high"
          sizes="calc(100vw - 4rem)"
          className="object-cover"
        />
      </div>
    </header>
  );
}
