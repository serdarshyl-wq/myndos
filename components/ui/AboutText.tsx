import Image from "next/image";
import Chars from "@/components/ui/Chars";
import { ABOUT_SLIDES, STORY_TEXT } from "@/lib/about";

const { lines, note, box, size, thumb, rule, noteBox, noteSize } = STORY_TEXT;

// About, part 2. Laid over the pinned stage; the story timeline opens it.
// The thumbnail slot at the start of the first line is where the slider lands;
// it only holds its own photo for reduced motion / no JS, where the slider
// stays in part 1 and part 2 sits below it (globals.css).
export default function AboutText() {
  return (
    <div data-story="part2" className="pointer-events-none absolute inset-0 z-10">
      <p
        className="absolute font-satoshi leading-[0.95] font-medium"
        style={{ left: `${box.left}vw`, top: `${box.top}vw`, width: `${box.width}vw`, fontSize: `${size}vw` }}
      >
        <span className="sr-only">{lines.join(" ")}</span>
        {lines.map((line, i) => (
          // Clipped below the line (descenders included): letters rise out of it.
          <span
            key={line}
            data-story-line
            className="block whitespace-nowrap [clip-path:inset(-50%_-5%_-25%_-5%)]"
          >
            {i === 0 && (
              <span
                data-story="slot"
                className="relative mr-[0.25em] inline-block overflow-hidden rounded-lg align-baseline"
                style={{ width: `${thumb.width}vw`, height: `${thumb.height}vw` }}
              >
                <Image
                  src={ABOUT_SLIDES[0].src}
                  alt=""
                  fill
                  unoptimized
                  sizes={`${thumb.width}vw`}
                  className="hidden object-cover"
                />
              </span>
            )}
            <Chars text={line} name="story" />
          </span>
        ))}
      </p>

      <div
        data-story="rule"
        aria-hidden
        className="absolute h-px bg-obsidian"
        style={{ left: `${box.left}vw`, top: `${rule.top}vw`, width: `${rule.width}vw` }}
      />

      <div
        className="absolute overflow-hidden"
        style={{ left: `${box.left}vw`, top: `${noteBox.top}vw`, width: `${noteBox.width}vw` }}
      >
        <p
          data-story="note"
          className="font-satoshi leading-[1.45]"
          style={{ fontSize: `${noteSize}vw` }}
        >
          {note}
        </p>
      </div>
    </div>
  );
}
