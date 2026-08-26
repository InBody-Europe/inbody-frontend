import { BlogTeaser } from "@/components/BlogTeaser";
import { ContactFormBlock } from "@/components/ContactFormBlock";
import { Hero } from "@/components/Hero";
import { ModelCtaBlock } from "@/components/ModelCtaBlock";
import { Sectors } from "@/components/Sectors";
import { getHomepageBlogTeaser } from "@/lib/graphql/blog-teaser";
import { getHomepageContactForm } from "@/lib/graphql/contact-form";
import { getHomepageHero, getHomepageSectors } from "@/lib/graphql/homepage";
import { getHomepageModelCta } from "@/lib/graphql/model-cta";

// Homepage: Hero → Sectors → Model CTA → Blog → Contact.
export default async function Home() {
  const [hero, sectors, modelCta, blogTeaser, contactForm] = await Promise.all([
    getHomepageHero(),
    getHomepageSectors(),
    getHomepageModelCta(),
    getHomepageBlogTeaser(),
    getHomepageContactForm(),
  ]);

  return (
    <>
      {hero ? <Hero {...hero} /> : null}
      {sectors ? <Sectors {...sectors} /> : null}
      {modelCta ? <ModelCtaBlock {...modelCta} /> : null}
      {blogTeaser ? <BlogTeaser {...blogTeaser} /> : null}
      {contactForm ? <ContactFormBlock {...contactForm} /> : null}
    </>
  );
}
