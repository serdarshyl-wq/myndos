import FooterStage from "@/components/ui/FooterStage";
import RiseRow from "@/components/ui/RiseRow";
import WaveLink from "@/components/ui/WaveLink";
import { FOOTER } from "@/lib/footer";

const LINK = "font-satoshi text-2xl leading-[1.2] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian";
const SMALL = "font-satoshi text-sm leading-none font-medium tracking-[0.2em] uppercase";

// The site footer (lib/footer.ts): full screen, bone, uncovered from behind
// the section before it (FooterStage).
export default function Footer() {
  const { title, text, pages, social, credit, concept, note, titleSize } = FOOTER;

  return (
    <FooterStage className="relative h-svh overflow-hidden bg-bone text-obsidian">
      <div data-footer="inner" className="absolute inset-0 flex flex-col justify-end gap-16 px-8 pt-32 pb-8">
        <div className="grid grid-cols-2 items-end gap-8">
          <div>
            <h2 className="mb-10 font-zodiak leading-none font-normal whitespace-nowrap" style={{ fontSize: `${titleSize}vw` }}>
              {title.map((line) => (
                <RiseRow key={line} name="footer">
                  {line}
                </RiseRow>
              ))}
            </h2>
            <p className="max-w-md font-satoshi text-lg leading-relaxed">{text}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 justify-self-end">
            <ul className="flex flex-col gap-6">
              {pages.map(({ label, href }) => (
                <li key={href}>
                  <WaveLink href={href} label={label} className={LINK} />
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-6">
              {social.map(({ label, href }) => (
                <li key={href}>
                  <WaveLink href={href} label={label} external className={LINK} />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="grid grid-cols-3 items-center border-t border-obsidian/20 pt-6">
          <WaveLink href={credit.href} label={credit.label} external className={`${SMALL} justify-self-start`} />
          <p className={`${SMALL} text-center`}>{concept}</p>
          <p className={`${SMALL} text-right`}>{note}</p>
        </div>
      </div>
    </FooterStage>
  );
}
