import type { Metadata } from "next";
import { GuideDemo } from "@/modules/guide/components/GuideDemo";
import { getHomeTemplates } from "@/modules/landing/server/home-templates";

export const metadata: Metadata = { title: "Guided tour", robots: { index: false, follow: true } };

/** Shown only while a guided tour runs: the screens after the home page, with a sample invitation. */
export default async function GuidePage() {
  return <GuideDemo homeTemplates={await getHomeTemplates()} />;
}
