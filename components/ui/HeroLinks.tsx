import WaveLink from "@/components/ui/WaveLink";
import { CONTACT_HREF, VILLAS_HREF } from "@/lib/constants";

// Semibold + a soft dark drop shadow (text and underline alike) keep the small
// bone labels crisp on the bright photo.
const linkClass =
  "hero-link font-satoshi text-lg leading-none font-semibold uppercase tracking-wide [filter:drop-shadow(0_1px_6px_rgb(42_39_37/0.55))] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-bone";

export default function HeroLinks() {
  return (
    <div className="hero-links flex gap-10">
      <WaveLink
        href={VILLAS_HREF}
        label="Explore villas"
        enter="hero-link"
        className={linkClass}
      />
      {/* TODO: copy */}
      <WaveLink
        href={CONTACT_HREF}
        label="Book a viewing"
        enter="hero-link"
        className={linkClass}
      />
    </div>
  );
}
