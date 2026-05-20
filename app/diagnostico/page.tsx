import { diagnostico } from "@/lib/content";
import { DiagnosticoSection } from "@/components/sections/DiagnosticoSection";

export const metadata = { title: "01 Diagnóstico" };

export default function DiagnosticoPage() {
  return <DiagnosticoSection data={diagnostico} />;
}
