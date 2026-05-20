import Image from "next/image";
import { site } from "@/lib/content";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-brand">
        <Image
          src="/logo.png"
          alt={site.brand}
          width={120}
          height={120}
          priority
          style={{ width: 64, height: "auto" }}
        />
        <div className="header-brand-text">
          <div className="logo">
            g <span>+</span> g <span style={{ color: "var(--text-muted)", fontSize: 22 }}>arquitectos</span>
          </div>
          <div className="header-brand-sub">Despacho de Arquitectura · Querétaro, México</div>
        </div>
      </div>
      <div className="header-meta">
        <strong>{site.documentTitle}</strong>
        {site.subtitle}
        <br />
        Versión {site.version} · {site.releaseDate}
        <br />
        Horizonte: {site.horizon}
      </div>
    </header>
  );
}
