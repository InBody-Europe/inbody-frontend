import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { FaqHero } from "@/components/faq/FaqHero";
import { getFaqPage } from "@/lib/graphql/faq";

// TODO(wpml): move to catch-all route + page template

export async function generateMetadata(): Promise<Metadata> {
  const page = await getFaqPage();
  // TODO(yoast): use Yoast SEO fields
  return {
    title: page?.title ?? "FAQ",
  };
}

export default async function FaqPage() {
  const page = await getFaqPage();
  if (!page) notFound();

  const faqEntities = page.categories.flatMap((category) =>
    category.faqs
      .filter((faq) => faq.answerPlain)
      .map((faq) => ({
        "@type": "Question" as const,
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: faq.answerPlain,
        },
      })),
  );

  const jsonLd =
    faqEntities.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqEntities,
        }
      : null;

  return (
    <>
      <FaqHero {...page.hero} />
      <FaqBrowser
        introHeading={page.intro.heading}
        introParagraphs={page.intro.paragraphs}
        categories={page.categories}
      />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </>
  );
}
