import type { PlaceholderBlock as PlaceholderBlockType } from "@/lib/types";

export function PlaceholderBlock({ tag, heading, body, stamp }: PlaceholderBlockType) {
  return (
    <div className="placeholder-block">
      <div className="placeholder-tag">{tag}</div>
      <div className="placeholder-heading">{heading}</div>
      <div className="placeholder-body">{body}</div>
      <div className="placeholder-stamp">{stamp}</div>
    </div>
  );
}
