import { notFound } from "next/navigation";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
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
import { getTestimonialsByCategory } from "@/lib/graphql/testimonials";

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

  const [testimonials, medicalApps] = await Promise.all([
    sectorKey
      ? getTestimonialsByCategory([`sector-${sectorKey}`])
      : Promise.resolve([]),
    showApplicationsMenu ? getMedicalApplications() : Promise.resolve([]),
  ]);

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
      {sectorKey && testimonials.length > 0 ? (
        <TestimonialsCarousel
          testimonials={testimonials}
          themeSlug={sectorKey}
        />
      ) : null}
      {sector.contact ? (
        <SectorContact slug={themeKey} {...sector.contact} />
      ) : null}
    </>
  );
}
