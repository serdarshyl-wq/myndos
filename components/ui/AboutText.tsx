import QueuedImage from "@/components/ui/QueuedImage";
import Chars from "@/components/ui/Chars";
import { ABOUT_SLIDES, STORY_TEXT } from "@/lib/about";

const { lines, note, slotSizes } = STORY_TEXT;

// About, part 2. Laid over the pinned stage; the story timeline opens it.
// The thumbnail slot at the start of the first line is where the slider lands;
// it only holds its own photo for reduced motion / no JS, where the slider
// stays in part 1 and part 2 sits below it. Layout: styles/sections/about.css.
export default function AboutText() {
  return (
    <div data-story="part2" className="about-part2 pointer-events-none absolute inset-0 z-10">
      <p className="about-sentence absolute font-satoshi leading-[0.95] font-medium">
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
                className="about-slot relative mr-[0.25em] inline-block overflow-hidden rounded-lg align-baseline"
              >
                <QueuedImage
                  src={ABOUT_SLIDES[0].src}
                  alt=""
                  sizes={slotSizes}
                  className="hidden object-cover"
                />
              </span>
            )}
            <Chars text={line} name="story" />
          </span>
        ))}
      </p>

      <div data-story="rule" aria-hidden className="about-rule absolute h-px bg-obsidian" />

      <div className="about-note-box absolute overflow-hidden">
        <p data-story="note" className="about-note font-satoshi leading-[1.45]">
          {note}
        </p>
      </div>
    </div>
  );
}
