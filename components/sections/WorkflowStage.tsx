"use client";

import { useState } from "react";
import { OwnerTag } from "@/components/OwnerTag";
import type { WorkflowStage as WorkflowStageData } from "@/lib/types";

const ownerLabelToClass = (owner: string): "carlos" | "guillermo" | "shared" => {
  const o = owner.trim().toLowerCase();
  if (o === "c" || o.startsWith("c ") || o.includes("carlos")) return "carlos";
  if (o === "g" || o.startsWith("g ") || o.includes("guillermo")) return "guillermo";
  return "shared";
};

export function WorkflowStage({ stage }: { stage: WorkflowStageData }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="workflow-stage">
      <button
        type="button"
        className="stage-header"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div className="stage-num">{stage.number}</div>
        <div className="stage-title-wrap">
          <div className="stage-name">{stage.name}</div>
          <div className="stage-sub">{stage.sub}</div>
        </div>
        <div className="stage-owners">
          {stage.owners.map((o, i) => (
            <OwnerTag key={i} role={o.role}>
              {o.label}
            </OwnerTag>
          ))}
        </div>
        <div className={`stage-toggle ${open ? "" : "collapsed"}`}>▾</div>
      </button>
      <div className={`stage-content ${open ? "" : "collapsed"}`}>
        <div className="flow-steps">
          {stage.steps.map((step) => (
            <div key={step.id} className="flow-step">
              <div className="step-num">{step.id}</div>
              <div className="step-content">
                <div className="step-title">{step.title}</div>
                <div className="step-detail">{step.detail}</div>
                {step.tool && <span className="step-tool">HERRAMIENTA: {step.tool}</span>}
              </div>
              <div className="step-owner">
                <OwnerTag role={ownerLabelToClass(step.owner)}>{step.owner}</OwnerTag>
              </div>
            </div>
          ))}
        </div>
        <div className="output-box">
          <div className="output-label">Output ↓</div>
          <div className="output-text">{stage.output}</div>
        </div>
      </div>
    </div>
  );
}
