import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LbwSlider1 } from "@/components/lookinbody-web/LbwSlider1";
import { LbwSlider2 } from "@/components/lookinbody-web/LbwSlider2";
import { LookinbodyWebCards } from "@/components/lookinbody-web/LookinbodyWebCards";
import { LookinbodyWebHero } from "@/components/lookinbody-web/LookinbodyWebHero";
import { LookinbodyWebIntro } from "@/components/lookinbody-web/LookinbodyWebIntro";
import { GravityFormSection } from "@/components/shared/GravityFormSection";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";
import { getLookinbodyWebPage } from "@/lib/graphql/lookinbody-web";

// TODO(wpml): move to catch-all route + page template

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLookinbodyWebPage();
  // TODO(yoast): use Yoast SEO fields
  return {
    title: page?.title ?? "Lookin'Body Web",
  };
}

export default async function LookinbodyWebPage() {
  const page = await getLookinbodyWebPage();
  if (!page) notFound();

  return (
    <>
      {page.hero ? <LookinbodyWebHero {...page.hero} /> : null}
      {page.intro ? <LookinbodyWebIntro {...page.intro} /> : null}
      {page.cards ? <LookinbodyWebCards {...page.cards} /> : null}
      <LbwSlider1 slides={page.slider1} />
      <LbwSlider2 slides={page.slider2} />
      <TestimonialsSection categories={page.testimonialCategories} />
      {page.contactForm ? (
        <GravityFormSection
          headingLine={page.contactForm.headingLine}
          headingHighlight={page.contactForm.headingHighlight}
          formId={page.contactForm.formId}
        />
      ) : null}
    </>
  );
}
