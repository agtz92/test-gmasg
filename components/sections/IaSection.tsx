import { SectionHeader } from "@/components/SectionHeader";
import { Callout } from "@/components/Callout";
import type { IaSection as IaData, Priority } from "@/lib/types";

const priorityMap: Record<Priority, { className: string; label: string }> = {
  high: { className: "pri-high", label: "Alta" },
  medium: { className: "pri-med", label: "Media" },
  low: { className: "pri-low", label: "Baja" },
  "next-stage": { className: "pri-low", label: "Siguiente etapa" }
};

const toolClass = (tool: string): string => {
  const t = tool.toLowerCase();
  if (t.includes("gemini")) return "gemini";
  if (t.includes("claude")) return "claude";
  if (t.includes("canva")) return "canva";
  if (t.includes("chatgpt")) return "chatgpt";
  if (t.includes("midj") || t.includes("dall")) return "midj";
  return "gemini";
};

export function IaSection({ data }: { data: IaData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <Callout data={data.callout} />

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="ai-table">
          <thead>
            <tr>
              <th style={{ width: "28%" }}>Necesidad</th>
              <th style={{ width: "18%" }}>Herramienta</th>
              <th style={{ width: "12%" }}>Prioridad</th>
              <th>Justificación</th>
            </tr>
          </thead>
          <tbody>
            {data.useCases.map((uc, i) => {
              const pri = priorityMap[uc.priority];
              return (
                <tr key={i}>
                  <td>
                    <span className="ai-need">{uc.need}</span>
                  </td>
                  <td>
                    {uc.tools.map((t, j) => (
                      <span key={j}>
                        <span className={`ai-tool-tag ${toolClass(t)}`}>{t}</span>
                        {j < uc.tools.length - 1 && <br />}
                      </span>
                    ))}
                  </td>
                  <td>
                    <span className={`priority-dot ${pri.className}`} />
                    {pri.label}
                  </td>
                  <td>{uc.justification}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 24 }}>
        <div className="grid-3">
          {data.stackLayers.map((layer, i) => (
            <div key={i} className="card">
              <div className={`card-title ai-stack-card-title ${layer.color}`}>{layer.title}</div>
              <ul className="diag-items">
                {layer.items.map((it, j) => {
                  const dot =
                    it.tone === "ok" ? "status-green" : it.tone === "warning" ? "status-yellow" : "status-red";
                  return (
                    <li key={j}>
                      <span className={`status-dot ${dot}`} />
                      <span>
                        <strong style={{ color: "var(--text)" }}>{it.name}</strong> — {it.description}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Callout data={data.closingNote} style={{ marginTop: 24 }} />
    </>
  );
}
