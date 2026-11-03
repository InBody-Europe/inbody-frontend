import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectorOverviewGrid } from "@/components/sector-overview/SectorOverviewGrid";
import { SectorOverviewHero } from "@/components/sector-overview/SectorOverviewHero";
import { getSectorOverviewPage } from "@/lib/graphql/sector-overview";

// TODO(wpml): move to catch-all route + page template; the hero comes from WP page /applications/

export async function generateMetadata(): Promise<Metadata> {
  const page = await getSectorOverviewPage();
  // TODO(yoast): use Yoast SEO fields
  return {
    title: page?.title ?? "Applications",
  };
}

export default async function SectorOverviewPage() {
  const page = await getSectorOverviewPage();
  if (!page) notFound();

  return (
    <>
      <SectorOverviewHero {...page.hero} />
      <SectorOverviewGrid sectors={page.sectors} />
    </>
  );
}
