import { dashboard } from "@/lib/content";
import { DraftSection } from "@/components/sections/DraftSection";

export const metadata = { title: "08 Dashboard" };

export default function DashboardPage() {
  return <DraftSection data={dashboard} />;
}
