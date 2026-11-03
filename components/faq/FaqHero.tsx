import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { FaqMedia } from "@/lib/graphql/faq";
import type { HeadingParts } from "@/lib/text";
import { joinHeadingParts } from "@/lib/text";

type FaqHeroProps = {
  heading: HeadingParts;
  image: FaqMedia | null;
};

export function FaqHero({ heading, image }: FaqHeroProps) {
  const label = joinHeadingParts(heading);

  return (
    <section
      className="faq-hero about-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="faq-hero-heading"
      style={image ? undefined : { background: "#B2B4B8" }}
    >
      <HeroNavTone fill="#B2B4B8" />

      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          unoptimized
          preload
          sizes="100vw"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div
        className="about-hero-gradient pointer-events-none absolute inset-0"
        aria-hidden
      />

      <Container className="relative z-10 flex min-h-[650px] flex-col items-start justify-center pt-[var(--navbar-height)] pb-20 text-left sm:pb-24 lg:pb-28">
        <div className="faq-hero-enter max-w-3xl">
          {heading.start || heading.highlight || heading.end ? (
            <AboutInlineHeading
              as="h1"
              id="faq-hero-heading"
              parts={heading}
              stackedHighlight
              className="text-h1"
            />
          ) : (
            <h1 id="faq-hero-heading" className="sr-only">
              {label || "FAQ"}
            </h1>
          )}
        </div>
      </Container>
    </section>
  );
}
