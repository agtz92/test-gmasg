import type { Severity, DiagItem as DiagItemType } from "@/lib/types";

const dotClass: Record<Severity, string> = {
  critical: "status-red",
  warning: "status-yellow",
  ok: "status-green"
};

interface ItemProps {
  tone: Severity;
  label?: string;
  text: string;
}

export function DiagListItem({ tone, label, text }: ItemProps) {
  return (
    <li>
      <span className={`status-dot ${dotClass[tone]}`} />
      {label ? (
        <span>
          <strong style={{ color: "var(--text)" }}>{label}:</strong>&nbsp;{text}
        </span>
      ) : (
        <span>{text}</span>
      )}
    </li>
  );
}

interface ListProps {
  items: DiagItemType[];
}

export function DiagItemList({ items }: ListProps) {
  return (
    <ul className="diag-items">
      {items.map((it, i) => (
        <DiagListItem key={i} tone={it.tone} label={it.label} text={it.text} />
      ))}
    </ul>
  );
}
