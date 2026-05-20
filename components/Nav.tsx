"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content";

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="site-nav">
      {site.navigation.map((item, idx) => {
        const href = `/${item.id}`;
        const active = pathname === href || (pathname === "/" && idx === 0);
        return (
          <Link key={item.id} href={href} className={active ? "active" : ""}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
