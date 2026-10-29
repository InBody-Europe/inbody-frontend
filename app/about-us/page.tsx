import { notFound } from "next/navigation";
import { AboutCeo } from "@/components/about/AboutCeo";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutVisionMission } from "@/components/about/AboutVisionMission";
import { WorldwideNetwork } from "@/components/WorldwideNetwork";
import { getAboutPage } from "@/lib/graphql/about";

export default async function AboutUsPage() {
  const page = await getAboutPage();
  if (!page) notFound();

  return (
    <>
      <AboutHero {...page.hero} />
      {page.intro ? <AboutIntro {...page.intro} /> : null}
      {page.visionMission ? (
        <AboutVisionMission cards={page.visionMission} />
      ) : null}
      {page.values ? <AboutValues {...page.values} /> : null}
      {page.ceo ? <AboutCeo {...page.ceo} /> : null}
      {page.timeline ? <AboutTimeline {...page.timeline} /> : null}
      <WorldwideNetwork />
    </>
  );
}
