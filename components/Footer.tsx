import FooterStage from "@/components/ui/FooterStage";
import RiseRow from "@/components/ui/RiseRow";
import WaveLink from "@/components/ui/WaveLink";
import { FOOTER } from "@/lib/footer";

const LINK = "footer-link font-satoshi leading-[1.2] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian";
const SMALL = "footer-small font-satoshi leading-none font-medium tracking-[0.2em] uppercase";

// The site footer (lib/footer.ts): full screen, bone, uncovered from behind
// the section before it (FooterStage). As tall as the screen with the browser
// bar slid away (lvh), so at the end of the page nothing of the section before
// shows above it; its content keeps to the screen the bar leaves (svh), at the
// bottom. Layout and sizes: styles/sections/footer.css.
export default function Footer() {
  const { title, text, pages, social, credit, concept, note } = FOOTER;

  return (
    <FooterStage className="relative h-lvh overflow-hidden bg-bone text-obsidian motion-safe:[clip-path:inset(0)]">
      {/* Fixed to the bottom of the screen, showing only through the footer,
          which clips it (clip-path clips fixed content; overflow does not):
          it holds still as the section before slides up off it. Reduced
          motion: in the footer, as it scrolls. */}
      <div
        data-footer="inner"
        className="footer-inner flex flex-col justify-end motion-safe:fixed motion-safe:inset-x-0 motion-safe:bottom-0 motion-safe:h-svh motion-reduce:absolute motion-reduce:inset-0"
      >
        <div className="footer-main grid items-end">
          <div>
            <h2 className="footer-title font-zodiak leading-none font-normal whitespace-nowrap">
              {title.map((line) => (
                <RiseRow key={line} name="footer">
                  {line}
                </RiseRow>
              ))}
            </h2>
            <p className="footer-text font-satoshi leading-relaxed">{text}</p>
          </div>

          <nav aria-label="Footer" className="footer-nav grid grid-cols-2 gap-8">
            <ul className="footer-links flex flex-col">
              {pages.map(({ label, href }) => (
                <li key={href}>
                  <WaveLink href={href} label={label} className={LINK} />
                </li>
              ))}
            </ul>
            <ul className="footer-links flex flex-col">
              {social.map(({ label, href }) => (
                <li key={href}>
                  <WaveLink href={href} label={label} external className={LINK} />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom grid items-center border-t border-obsidian/20">
          <WaveLink href={credit.href} label={credit.label} external author className={`${SMALL} justify-self-start`} />
          <p className={`${SMALL} footer-concept`}>{concept}</p>
          <p className={`${SMALL} footer-note`}>{note}</p>
        </div>
      </div>
    </FooterStage>
  );
}
