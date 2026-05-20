import { SectionHeader } from "@/components/SectionHeader";
import { WorkflowStage } from "./WorkflowStage";
import type { WorkflowSection as WorkflowData } from "@/lib/types";

export function WorkflowSection({ data }: { data: WorkflowData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      {data.stages.map((s) => (
        <WorkflowStage key={s.number} stage={s} />
      ))}
    </>
  );
}
