import { plan } from "@/lib/content";
import { PlanSection } from "@/components/sections/PlanSection";

export const metadata = { title: "05 Plan 2026" };

export default function PlanPage() {
  return <PlanSection data={plan} />;
}
