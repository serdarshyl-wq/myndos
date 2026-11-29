import CountUp from "@/components/ui/CountUp";
import PlanViewer from "@/components/ui/PlanViewer";
import { PLAN_BASE, PLAN_FLOORS } from "@/lib/floorPlans";
import { ARCHITECTURE_TEXT } from "@/lib/architecture";
import { BODY } from "@/lib/page";
import { PLAN_SUMMARY } from "@/lib/villaFacts";

// The floor plans (the villa panel links here: #plans): the tabs, the drawing
// and its room list (PlanViewer), and under them the villa in six figures,
// their numbers counting up the first time they come onto the screen.
export default function FloorPlans() {
  return (
    <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-24 px-8 pt-32 pb-32 text-obsidian">
      <h2 id="plans-heading" className="font-zodiak text-4xl leading-none font-normal lg:text-[3vw]">
        Floor plans
      </h2>
      <p className={`mt-4 mb-10 ${BODY}`}>{ARCHITECTURE_TEXT.plans}</p>
      <PlanViewer base={PLAN_BASE} floors={PLAN_FLOORS} />
      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-obsidian/15 pt-8 md:grid-cols-3 lg:grid-cols-6">
        {PLAN_SUMMARY.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-2">
            <dt className="font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase">{label}</dt>
            <dd className="font-zodiak text-3xl leading-none lg:text-[2.4vw]">
              {/* Only the numbers count up; ≈, + WC and × stand. */}
              <CountUp text={value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
