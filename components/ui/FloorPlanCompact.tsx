import PlanViewer from "@/components/ui/PlanViewer";
import WaveLink from "@/components/ui/WaveLink";
import { PLAN_BASE, PLAN_FLOORS } from "@/lib/floorPlans";

// The villa panel's floor plans: the same drawings and tabs as the
// Architecture page's, without the room list, and a link to those.
export default function FloorPlanCompact() {
  return (
    <div>
      <PlanViewer base={PLAN_BASE} floors={PLAN_FLOORS} compact />
      {/* TODO: copy */}
      <WaveLink href="/architecture#plans" label="See full plans" className="mt-5 font-satoshi text-sm font-medium" />
    </div>
  );
}
