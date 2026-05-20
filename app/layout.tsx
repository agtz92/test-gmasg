import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/content";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap"
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: `${site.brand} — ${site.documentTitle}`,
  description: `${site.documentTitle} · ${site.subtitle}`
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${spaceMono.variable}`}>
      <body>
        <div className="wrapper">
          <Header />
          <Nav />
          <main className="section">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
