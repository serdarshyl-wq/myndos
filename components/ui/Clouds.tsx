import Image from "next/image";

// Only the wispy layer for now: the dense back layer (cloud-full-bone.webp)
// made the band too heavy.
const SRC = "/images/cloud-edge-bone.webp";
const RATIO = "1024 / 572";

// A full-width band of fog in the page flow. Its top is transparent and its
// bottom is solid bone, so whatever sits under it (the sticky hero) fades into
// the bone section that follows. Reduced motion: hidden, the band collapses.
export default function Clouds() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative w-full motion-reduce:hidden"
      style={{ aspectRatio: RATIO }}
    >
      <Image
        src={SRC}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-bottom"
      />
    </div>
  );
}
