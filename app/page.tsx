import type { Viewport } from "next";
import { Landing } from "@/modules/landing/components/Landing";
import { getHomeTemplates } from "@/modules/landing/server/home-templates";

/** The hero's colour (`--color-hero`), so the phone's status bar joins the page. Landing.tsx follows dark mode. */
export const viewport: Viewport = { themeColor: "#EEF2E1" };

export default async function Home() {
  return <Landing homeTemplates={await getHomeTemplates()} />;
}
