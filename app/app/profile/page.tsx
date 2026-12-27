import type { Metadata } from "next";
import { ProfilePage } from "@/modules/dashboard/components/HostPages";

export const metadata: Metadata = { title: "Profile" };

export default function HostProfilePage() {
  return <ProfilePage />;
}
