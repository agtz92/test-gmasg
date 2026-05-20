import { trailcam } from "@/lib/content";
import { DraftSection } from "@/components/sections/DraftSection";

export const metadata = { title: "07 TrailCam" };

export default function TrailcamPage() {
  return <DraftSection data={trailcam} />;
}
