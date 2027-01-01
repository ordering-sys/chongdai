import type { Metadata } from "next";
import { designPageMetadata, designParams, DesignPageView } from "@/modules/marketing/server/pages";

// Like the guest pages: wait for the address instead of streaming, so an unknown design can answer 404.
export const instant = false;

export const generateStaticParams = designParams;

export async function generateMetadata({ params }: PageProps<"/templates/[design]">): Promise<Metadata> {
  return designPageMetadata("km", (await params).design);
}

export default async function Page({ params }: PageProps<"/templates/[design]">) {
  return <DesignPageView lang="km" slug={(await params).design} />;
}
