import { SectionHeader } from "@/components/SectionHeader";
import { Callout } from "@/components/Callout";
import type { DiagnosticoSection as DiagnosticoData, DiagBucket, DotColor } from "@/lib/types";

const dotMap: Record<DotColor, string> = {
  red: "status-red",
  yellow: "status-yellow",
  green: "status-green"
};

function BucketRow({ bucket }: { bucket: DiagBucket }) {
  return (
    <div className="grid-3" style={{ marginBottom: 16 }}>
      {bucket.cards.map((card, idx) => (
        <div key={idx} className={`diag-card ${bucket.tone}`}>
          <div className="diag-label">{bucket.label}</div>
          <div className="diag-title">{card.title}</div>
          <ul className="diag-items">
            {card.items.map((it, j) => (
              <li key={j}>
                <span className={`status-dot ${dotMap[bucket.dotColor]}`} />
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function DiagnosticoSection({ data }: { data: DiagnosticoData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <Callout data={data.callout} />
      {data.buckets.map((bucket) => (
        <BucketRow key={bucket.key} bucket={bucket} />
      ))}
    </>
  );
}
