import { notFound } from "next/navigation";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";
import { SectorApplicationsMenu } from "@/components/sector/SectorApplicationsMenu";
import { SectorContact } from "@/components/sector/SectorContact";
import { SectorDeviceCta } from "@/components/sector/SectorDeviceCta";
import { SectorHero } from "@/components/sector/SectorHero";
import { SectorIntegrations } from "@/components/sector/SectorIntegrations";
import { SectorIntro } from "@/components/sector/SectorIntro";
import { SectorStats } from "@/components/sector/SectorStats";
import { SectorStory } from "@/components/sector/SectorStory";
import { SectorWhy } from "@/components/sector/SectorWhy";
import {
  getMedicalApplications,
  getSectorPage,
  getSectorSlugs,
  sectorUri,
} from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

export async function generateStaticParams() {
  return getSectorSlugs();
}

export default async function SectorPage({
  params,
}: PageProps<"/sector/[...slug]">) {
  const { slug } = await params;
  const slugParts = Array.isArray(slug) ? slug : [slug];
  const currentUri = sectorUri(slugParts);

  const sector = await getSectorPage(slugParts);
  if (!sector) notFound();

  const sectorKey = sector.sectorKey;
  const showApplicationsMenu =
    sectorKey === "medical" || currentUri.startsWith("/sector/medical/");

  const medicalApps = showApplicationsMenu
    ? await getMedicalApplications()
    : [];

  // Theme prop still named `slug` on section components — value is the fixed sectorKey.
  const themeKey = sectorKey ?? "";

  return (
    <>
      <SectorHero slug={themeKey} {...sector.hero} />
      {showApplicationsMenu && medicalApps.length > 0 ? (
        <SectorApplicationsMenu
          items={medicalApps}
          currentUri={currentUri}
          themeSlug={themeKey}
        />
      ) : null}
      {sector.intro ? <SectorIntro slug={themeKey} {...sector.intro} /> : null}
      {sector.why ? <SectorWhy slug={themeKey} {...sector.why} /> : null}
      {sector.stats ? <SectorStats slug={themeKey} {...sector.stats} /> : null}
      {sector.integrations ? (
        <SectorIntegrations {...sector.integrations} />
      ) : null}
      {sector.story ? <SectorStory slug={themeKey} {...sector.story} /> : null}
      {sector.deviceCta ? (
        <SectorDeviceCta slug={themeKey} {...sector.deviceCta} />
      ) : null}
      <TestimonialsSection
        categories={sectorKey ? [`sector-${sectorKey}`] : []}
        theme={getSectorTheme(themeKey)}
      />
      {sector.contact ? (
        <SectorContact slug={themeKey} {...sector.contact} />
      ) : null}
    </>
  );
}
