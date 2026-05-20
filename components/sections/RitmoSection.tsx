import { SectionHeader } from "@/components/SectionHeader";
import { Callout } from "@/components/Callout";
import { DiagItemList } from "@/components/DiagItem";
import type { RitmoSection as RitmoData } from "@/lib/types";

export function RitmoSection({ data }: { data: RitmoData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <Callout data={data.callout} />

      <div className="rhythm-grid">
        {data.weeklyRhythm.map((d) => (
          <div key={d.day} className={`rhythm-day ${d.highlight ? "highlight" : ""}`}>
            <div className="rhythm-dayname">{d.day}</div>
            <ul className="rhythm-events">
              {d.events.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">{data.biweeklyRituals.title}</div>
          <DiagItemList items={data.biweeklyRituals.items} />
        </div>
        <div className="card">
          <div className="card-title">{data.monthlyRituals.title}</div>
          <DiagItemList items={data.monthlyRituals.items} />
        </div>
      </div>
    </>
  );
}
