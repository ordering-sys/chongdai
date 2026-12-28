import type { Metadata } from "next";
import { LegalPage } from "@/modules/legal/components/LegalPage";
import { termsContent } from "@/modules/legal/content";
import { getPlanPrices } from "@/modules/plans/server";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for creating, paying for and sharing Chongdai invitations.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  return <LegalPage kind="terms" content={termsContent(await getPlanPrices())} />;
}
