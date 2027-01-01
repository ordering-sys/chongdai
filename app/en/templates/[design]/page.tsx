import type { Metadata } from "next";
import { designPageMetadata, designParams, DesignPageView } from "@/modules/marketing/server/pages";

// Like the guest pages: wait for the address instead of streaming, so an unknown design can answer 404.
export const instant = false;

export const generateStaticParams = designParams;

export async function generateMetadata({ params }: PageProps<"/en/templates/[design]">): Promise<Metadata> {
  return designPageMetadata("en", (await params).design);
}

export default async function Page({ params }: PageProps<"/en/templates/[design]">) {
  return <DesignPageView lang="en" slug={(await params).design} />;
}
