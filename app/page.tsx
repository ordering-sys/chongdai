import type { Viewport } from "next";
import { Landing } from "@/modules/landing/components/Landing";

// The browser bar matches the landing page's green, not the app's maroon.
export const viewport: Viewport = { themeColor: "#1A3F22" };

export default function Home() {
  return <Landing />;
}
