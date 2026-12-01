import StatusMark from "@/components/ui/StatusMark";
import { tally } from "@/lib/villas";

const STATUSES = ["available", "reserved", "sold"] as const;

// The Villas page's opening, kept compact so the site plan's plots under it
// fit the first screen: its title at the left; at the right how many villas are
// available, reserved and sold, each with the sign the plan draws it with.
// Mobile: the counts under the title. Layout and sizes: styles/sections/villas.css.
export default function VillasHead() {
  const count = tally();

  return (
    <header className="villas-head grid items-end text-obsidian">
      <div>
        {/* TODO: copy */}
        <h1 className="villas-title scroll-mt-24 font-zodiak leading-none font-normal">Villas</h1>
        {/* TODO: copy (short text under the title) */}
      </div>
      <dl className="villas-counts flex scroll-mt-24">
        {STATUSES.map((status) => (
          <div key={status} className="flex flex-col-reverse gap-2">
            <dt className="villas-status flex items-center font-satoshi font-medium tracking-[0.2em] uppercase">
              <StatusMark status={status} />
              {status}
            </dt>
            <dd className="villas-count font-zodiak leading-none">{count[status]}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
