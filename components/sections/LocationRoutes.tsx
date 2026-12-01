import CountUp from "@/components/ui/CountUp";
import RouteMap from "@/components/ui/RouteMap";
import RouteStage from "@/components/ui/RouteStage";
import { DISTANCES, LOCATION_TEXT } from "@/lib/location";

const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// Getting here: the map (7 of 12 columns) beside the distances by road, set
// as the bearings of Architecture's Light and orientation are, their numbers
// rolling into place (CountUp), and a note under them. The map's routes
// start drawing together with the first number (RouteStage, cued by it).
// Narrow screens: the map above; its routes start as it comes well onto the
// screen.
export default function LocationRoutes() {
  return (
    <section aria-labelledby="getting-here" className="px-8 pt-32 text-obsidian">
      <RouteStage className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div data-route-map className="lg:col-span-7">
          <RouteMap />
        </div>
        <div className="lg:col-span-5">
          <h2 id="getting-here" className="font-zodiak text-4xl leading-none font-normal lg:text-[3vw]">
            {LOCATION_TEXT.route}
          </h2>
          <dl className="mt-10 border-t border-obsidian/15">
            {DISTANCES.map(({ label, distance, time }, i) => (
              <div key={label} className="flex items-baseline justify-between gap-6 border-b border-obsidian/15 py-5">
                <dt className={LABEL}>{label}</dt>
                <dd className="text-right">
                  <span
                    data-route-cue={i === 0 ? "" : undefined}
                    className="block font-zodiak text-3xl leading-none whitespace-nowrap lg:text-[2.4vw]"
                  >
                    <CountUp text={distance} />
                  </span>
                  <span className="mt-2 block font-satoshi text-sm whitespace-nowrap">
                    <CountUp text={time} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-satoshi text-sm">{LOCATION_TEXT.note}</p>
        </div>
      </RouteStage>
    </section>
  );
}
