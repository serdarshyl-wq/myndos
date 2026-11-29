import LightDiagram from "@/components/ui/LightDiagram";
import LightStage from "@/components/ui/LightStage";
import { ARCHITECTURE_TEXT, GOLDEN_SUN } from "@/lib/architecture";
import { BODY } from "@/lib/page";
import { PLAN_SHAPES } from "@/lib/floorPlans";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// TODO: copy (the words under the two bearings)
const FIGURES = [
  { label: "Sea facade", value: `${PLAN_SHAPES.bearings.front}°`, note: "South-west" },
  {
    label: "Golden-hour sun",
    value: `${GOLDEN_SUN.azimuth}°`,
    note: `${Math.round(GOLDEN_SUN.elevation)}° above the horizon`,
  },
];

// Light and orientation, after the floor plans: the diagram (7 of 12
// columns) beside its title, its short text and two bearings. Narrow screens:
// the diagram above. The sun travels its arc and the rays strengthen with the
// scroll (LightStage); with reduced motion the diagram stands as drawn.
export default function ArchitectureLight() {
  return (
    <section aria-labelledby="light-heading" className="px-8 pb-32 text-obsidian">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <LightStage className="lg:col-span-7">
          <LightDiagram />
        </LightStage>
        <div className="lg:col-span-5">
          <h2 id="light-heading" className="font-zodiak text-4xl leading-none font-normal lg:text-[3vw]">
            Light and orientation
          </h2>
          <p className={`mt-6 ${BODY}`}>{ARCHITECTURE_TEXT.light}</p>
          <dl className="mt-10 border-t border-obsidian/15">
            {FIGURES.map(({ label, value, note }) => (
              <div key={label} className="flex items-baseline justify-between gap-6 border-b border-obsidian/15 py-5">
                <dt className={LABEL}>{label}</dt>
                <dd className="text-right">
                  <span className="block font-zodiak text-3xl leading-none lg:text-[2.4vw]">{value}</span>
                  <span className="mt-2 block font-satoshi text-sm">{note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
