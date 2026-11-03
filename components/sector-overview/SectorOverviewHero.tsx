import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { SectorOverviewMedia } from "@/lib/graphql/sector-overview";
import type { HeadingParts } from "@/lib/text";
import { joinHeadingParts } from "@/lib/text";

type SectorOverviewHeroProps = {
  heading: HeadingParts;
  image: SectorOverviewMedia | null;
};

/**
 * Design: bold "InBody" + light rest. WP still stores the full phrase in the
 * highlight field — split until the content is corrected.
 */
function normalizeHeroHeading(parts: HeadingParts): HeadingParts {
  if (parts.start || parts.end || !parts.highlight) return parts;
  const match = parts.highlight.match(/^(InBody)\s+(.+)$/i);
  if (!match) return parts;
  return { start: null, highlight: match[1], end: match[2] };
}

export function SectorOverviewHero({ heading, image }: SectorOverviewHeroProps) {
  const parts = normalizeHeroHeading(heading);
  const label = joinHeadingParts(parts);

  return (
    <section
      className="sector-overview-hero about-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="sector-overview-hero-heading"
      style={image ? undefined : { background: "#2a2a2a" }}
    >
      <HeroNavTone fill="#1a1a1a" navStyle="light" />

      {image ? (
        <Image
          src={image.src}
          alt={image.alt || ""}
          fill
          unoptimized
          preload
          sizes="100vw"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div
        className="sector-overview-hero-gradient-base pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div
        className="sector-overview-hero-gradient-top pointer-events-none absolute inset-0"
        aria-hidden
      />

      <Container className="relative z-10 flex min-h-[650px] flex-col items-start justify-center pt-[var(--navbar-height)] pb-20 text-left sm:pb-24 lg:pb-28">
        {parts.start || parts.highlight || parts.end ? (
          <AboutInlineHeading
            as="h1"
            id="sector-overview-hero-heading"
            parts={parts}
            tone="white"
            className="max-w-3xl text-balance text-h1 !font-[300]"
          />
        ) : (
          <h1 id="sector-overview-hero-heading" className="sr-only">
            {label || "InBody Applications"}
          </h1>
        )}
      </Container>
    </section>
  );
}
