import type { TwoLineTitle } from "@/lib/types";

interface Props {
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
}

export function SectionHeader({ number, label, title, subtitle }: Props) {
  return (
    <>
      <div className="section-label">
        {number} — {label}
      </div>
      <div className="section-title">
        {title.line1}
        <br />
        {title.line2}
      </div>
      <div className="section-sub">{subtitle}</div>
    </>
  );
}
