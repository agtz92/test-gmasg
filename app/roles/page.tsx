import { roles } from "@/lib/content";
import { RolesSection } from "@/components/sections/RolesSection";

export const metadata = { title: "02 Roles & Organigrama" };

export default function RolesPage() {
  return <RolesSection data={roles} />;
}
