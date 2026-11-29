import StatusMark from "@/components/ui/StatusMark";
import { tally } from "@/lib/villas";

const STATUSES = ["available", "reserved", "sold"] as const;

// The Villas page's opening, kept compact so the site plan's plots under it
// fit the first screen: its title at the left; at the right how many villas are
// available, reserved and sold, each with the sign the plan draws it with.
export default function VillasHead() {
  const count = tally();

  return (
    <header className="grid grid-cols-[1fr_auto] items-end gap-12 px-8 pt-28 pb-6 text-obsidian">
      <div>
        {/* TODO: copy */}
        <h1 className="scroll-mt-24 font-zodiak text-[3.5vw] leading-none font-normal">Villas</h1>
        {/* TODO: copy (short text under the title) */}
      </div>
      <dl className="flex scroll-mt-24 gap-12">
        {STATUSES.map((status) => (
          <div key={status} className="flex flex-col-reverse gap-2">
            <dt className="flex items-center gap-3 font-satoshi text-sm font-medium tracking-[0.2em] uppercase">
              <StatusMark status={status} />
              {status}
            </dt>
            <dd className="font-zodiak text-[2.4vw] leading-none">{count[status]}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
