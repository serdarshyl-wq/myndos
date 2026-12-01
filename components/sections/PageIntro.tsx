import Image from "next/image";
import { BODY, PAGE_INTRO_SIZES, type Picture } from "@/lib/page";

// An inner page's opening: a large title, its sentence, and a photograph
// across the page. The photograph is the page's largest paint: fetched first,
// never hidden waiting for script. A page without one (Buying in Turkey)
// opens on the title and its sentence alone.
export default function PageIntro({ title, text, image }: { title: string; text: string; image?: Picture }) {
  return (
    <header className="px-8 pt-28 text-obsidian">
      <h1 className="font-zodiak text-5xl leading-none font-normal lg:text-[7vw]">{title}</h1>
      <p className={`mt-6 max-w-xl lg:max-w-[36vw] ${BODY}`}>{text}</p>
      {image && (
        <div className="relative mt-10 aspect-video overflow-hidden rounded-[2rem]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            fetchPriority="high"
            sizes={PAGE_INTRO_SIZES}
            className="object-cover"
          />
        </div>
      )}
    </header>
  );
}
