import { SectionHeader } from "@/components/SectionHeader";
import { PlaceholderBlock } from "@/components/PlaceholderBlock";
import type { DraftSection as DraftData } from "@/lib/types";

export function DraftSection({ data }: { data: DraftData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <PlaceholderBlock {...data.placeholder} />
    </>
  );
}
