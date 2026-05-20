import { ia } from "@/lib/content";
import { IaSection } from "@/components/sections/IaSection";

export const metadata = { title: "06 Stack de IA" };

export default function IaPage() {
  return <IaSection data={ia} />;
}
