import { ritmo } from "@/lib/content";
import { RitmoSection } from "@/components/sections/RitmoSection";

export const metadata = { title: "04 Ritmo Operativo" };

export default function RitmoPage() {
  return <RitmoSection data={ritmo} />;
}
