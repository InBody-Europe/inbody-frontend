import { notFound } from "next/navigation";
import { SectorHero } from "@/components/sector/SectorHero";
import { getSectorPage, getSectorSlugs } from "@/lib/graphql/sector";

export async function generateStaticParams() {
  return getSectorSlugs();
}

export default async function SectorPage({
  params,
}: PageProps<"/sector/[slug]">) {
  const { slug } = await params;
  const sector = await getSectorPage(slug);
  if (!sector) notFound();

  return <SectorHero slug={slug} {...sector.hero} />;
}
