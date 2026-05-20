"use client";

import { useState } from "react";
import type { PlanTask as PlanTaskData, OwnerCode } from "@/lib/types";

const ownerClass: Record<OwnerCode, string> = { C: "c", G: "g", A: "a" };

export function PlanTask({ task }: { task: PlanTaskData }) {
  const [done, setDone] = useState(Boolean(task.done));

  return (
    <li className={`task-item ${done ? "done" : ""} ${task.priority ? "priority" : ""}`}>
      <button
        type="button"
        className={`task-check ${done ? "done" : ""}`}
        onClick={() => setDone((v) => !v)}
        aria-pressed={done}
        aria-label="Marcar como hecha"
      >
        ✓
      </button>
      <span className={`task-owner-tag ${ownerClass[task.owner]}`}>{task.owner}</span>
      <span className="task-text">
        {task.priority && <strong className="task-priority-label">{task.priority}</strong>}
        {task.text}
      </span>
    </li>
  );
}
