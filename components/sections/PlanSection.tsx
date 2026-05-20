import { SectionHeader } from "@/components/SectionHeader";
import { Callout } from "@/components/Callout";
import { PlanTask } from "./PlanTask";
import type { PlanSection as PlanData, PlanPhase, PhaseColor } from "@/lib/types";

const phaseColorClass = (c: PhaseColor) => c;

const monthNumClass = (phaseKey: string): string => {
  if (phaseKey === "Q2") return "q2";
  if (phaseKey === "Q3") return "q3";
  if (phaseKey === "Q4") return "q4";
  return "cierre";
};

function PhaseBlock({ phase }: { phase: PlanPhase }) {
  const numClass = monthNumClass(phase.key);
  const headerTag =
    phase.key === "CIERRE"
      ? `CIERRE — ${phase.period}`
      : `FASE ${phase.phaseNumber} — ${phase.quarter} ${phase.period}`;

  return (
    <>
      <div className="phase-header">
        <span className={`phase-header-tag ${phaseColorClass(phase.color)}`}>{headerTag}</span>
        <span className="phase-header-name">{phase.name}</span>
      </div>
      {phase.months.map((m) => (
        <div key={m.monthNumber} className="plan-month">
          <div className="month-header">
            <div className={`month-num ${numClass}`}>{m.monthNumber}</div>
            <div className="month-info">
              <div className="month-title">
                {m.title}
                {m.titleBadge && <span className="month-title-badge">{m.titleBadge}</span>}
              </div>
              <div className="month-focus">
                {m.monthName} — {m.focus}
              </div>
            </div>
          </div>
          <div className="weeks-grid">
            {m.weeks.map((w, idx) => (
              <div key={idx} className="week-card">
                <div className="week-label">{w.label}</div>
                <div className="week-title">{w.title}</div>
                <ul className="task-list">
                  {w.tasks.map((t, ti) => (
                    <PlanTask key={ti} task={t} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function PlanSection({ data }: { data: PlanData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <Callout data={data.callout} />

      <div className="august-note">
        <span className="august-note-icon">{data.augustNote.icon}</span>
        <div>
          <span className="august-note-headline">{data.augustNote.headline}</span>{" "}
          <span className="august-note-body">{data.augustNote.body}</span>
        </div>
      </div>

      <div className="phases-overview">
        {data.phasesOverview.map((po, i) => (
          <div key={i} className="phase-overview-card">
            <div className={`phase-overview-label ${phaseColorClass(po.color)}`}>
              {po.quarter} · {po.period}
            </div>
            <div className="phase-overview-name">{po.name}</div>
            <div className="phase-overview-desc">{po.description}</div>
            <div className="phase-overview-count">{po.changes} cambios</div>
          </div>
        ))}
      </div>

      {data.phases.map((p) => (
        <PhaseBlock key={p.key} phase={p} />
      ))}

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-title">Leyenda de responsables</div>
        <div className="owner-legend-row">
          {data.ownerLegend.map((o) => {
            const variant = o.code === "C" ? "c" : o.code === "G" ? "g" : "a";
            return (
              <div key={o.code} className="owner-legend-item">
                <span className={`task-owner-tag ${variant} owner-legend-tag`}>{o.code}</span>
                <span className="owner-legend-label">{o.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
