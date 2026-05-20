import { workflow } from "@/lib/content";
import { WorkflowSection } from "@/components/sections/WorkflowSection";

export const metadata = { title: "03 Workflow" };

export default function WorkflowPage() {
  return <WorkflowSection data={workflow} />;
}
