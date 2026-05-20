import type { OwnerLabelRole } from "@/lib/types";

interface Props {
  role: OwnerLabelRole | "c" | "g" | "a";
  children: React.ReactNode;
  className?: string;
}

/**
 * `owner-tag` viene en dos variantes en el HTML original:
 *  - .owner-tag.{carlos|guillermo|shared} (en workflow stages)
 *  - .task-owner-tag.{c|g|a}             (en plan tasks)
 *
 * Este componente solo cubre la primera; para tareas del plan usar TaskOwnerTag.
 */
export function OwnerTag({ role, children, className = "" }: Props) {
  const map: Record<string, string> = {
    carlos: "carlos",
    guillermo: "guillermo",
    shared: "shared",
    c: "carlos",
    g: "guillermo",
    a: "shared"
  };
  const variant = map[role] ?? "shared";
  return <span className={`owner-tag ${variant} ${className}`.trim()}>{children}</span>;
}
