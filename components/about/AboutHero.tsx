import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { AboutMedia } from "@/lib/graphql/about";
import type { HeadingParts } from "@/lib/text";
import { joinHeadingParts } from "@/lib/text";

type AboutHeroProps = {
  heading: HeadingParts;
  image: AboutMedia | null;
};

export function AboutHero({ heading, image }: AboutHeroProps) {
  const label = joinHeadingParts(heading);

  return (
    <section
      className="about-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="about-hero-heading"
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

      <Container className="relative z-10 flex min-h-[650px] flex-col items-center justify-center pt-[var(--navbar-height)] pb-20 text-center sm:pb-24 lg:items-start lg:pb-28 lg:text-left">
        {heading.start || heading.highlight || heading.end ? (
          <AboutInlineHeading
            as="h1"
            id="about-hero-heading"
            parts={heading}
            stackedHighlight
            className="max-w-3xl text-h1"
          />
        ) : (
          <h1 id="about-hero-heading" className="sr-only">
            {label || "About Us"}
          </h1>
        )}
      </Container>
    </section>
  );
}
