import { site } from "@/lib/content";

export function Footer() {
  return (
    <div className="doc-footer">
      <span>{site.footer.left}</span>
      <span>{site.footer.center}</span>
      <span>{site.footer.right}</span>
    </div>
  );
}
