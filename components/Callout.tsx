import type { Callout as CalloutType } from "@/lib/types";

interface Props extends Partial<CalloutType> {
  label?: string;
  body?: string;
  data?: CalloutType;
  style?: React.CSSProperties;
}

export function Callout({ label, body, data, style }: Props) {
  const resolvedLabel = data?.label ?? label;
  const resolvedBody = data?.body ?? body;

  return (
    <div className="callout" style={style}>
      {resolvedLabel && <strong>{resolvedLabel}:</strong>} {resolvedBody}
    </div>
  );
}
