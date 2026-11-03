import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogTeaser } from "@/components/BlogTeaser";
import { BcDeviceCta } from "@/components/body-composition/BcDeviceCta";
import { BcSlider1 } from "@/components/body-composition/BcSlider1";
import { BcSlider2 } from "@/components/body-composition/BcSlider2";
import { BodyCompositionCards } from "@/components/body-composition/BodyCompositionCards";
import { BodyCompositionHero } from "@/components/body-composition/BodyCompositionHero";
import { BodyCompositionIntro } from "@/components/body-composition/BodyCompositionIntro";
import { BodyCompositionMuscle } from "@/components/body-composition/BodyCompositionMuscle";
import { BodyCompositionRisks } from "@/components/body-composition/BodyCompositionRisks";
import { getBlogTeaserPosts } from "@/lib/graphql/blog-teaser";
import { getBodyCompositionPage } from "@/lib/graphql/body-composition";

// TODO(wpml): move to catch-all route + page template

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBodyCompositionPage();
  // TODO(yoast): use Yoast SEO fields
  return {
    title: page?.title ?? "Body Composition",
  };
}

export default async function BodyCompositionPage() {
  const [page, blogPosts] = await Promise.all([
    getBodyCompositionPage(),
    getBlogTeaserPosts(),
  ]);
  if (!page) notFound();

  return (
    <>
      {page.hero ? <BodyCompositionHero {...page.hero} /> : null}
      {page.intro ? <BodyCompositionIntro {...page.intro} /> : null}
      <BcSlider1 slides={page.slider1} />
      {page.muscle ? <BodyCompositionMuscle {...page.muscle} /> : null}
      {page.cards ? <BodyCompositionCards {...page.cards} /> : null}
      <BcSlider2 slides={page.slider2} />
      {page.risks ? <BodyCompositionRisks {...page.risks} /> : null}
      {page.deviceCta ? <BcDeviceCta {...page.deviceCta} /> : null}
      {blogPosts.length > 0 ? (
        <BlogTeaser posts={blogPosts} titleParts={page.blogsHeading} />
      ) : null}
    </>
  );
}
