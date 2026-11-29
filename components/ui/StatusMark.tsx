import type { VillaStatus } from "@/lib/villas";

// The small sign for a status, as the site plan draws it: available a solid
// line, reserved a dashed one, sold the dark veil it lies under on the plan.
const MARK: Record<VillaStatus, string> = {
  available: "h-0 w-6 border-t-2 border-solid border-obsidian",
  reserved: "h-0 w-6 border-t-2 border-dashed border-obsidian",
  sold: "size-3 border border-obsidian/30 bg-obsidian/45",
};

export default function StatusMark({ status }: { status: VillaStatus }) {
  return <span aria-hidden className={`inline-block shrink-0 ${MARK[status]}`} />;
}
