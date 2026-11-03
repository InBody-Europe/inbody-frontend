import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { BodyCompositionHeroMedia } from "@/components/body-composition/BodyCompositionHeroMedia";
import type { BodyCompositionHeroData } from "@/lib/graphql/body-composition";
import { joinHeadingParts } from "@/lib/text";

type BodyCompositionHeroProps = BodyCompositionHeroData;

export function BodyCompositionHero({
  heading,
  image,
  hotspots,
}: BodyCompositionHeroProps) {
  const label = joinHeadingParts(heading);

  return (
    <section
      className="bc-hero hero-under-nav relative min-h-[650px] overflow-x-clip overflow-y-hidden bg-white"
      aria-labelledby="bc-hero-heading"
    >
      <HeroNavTone fill="#B2B4B8" />

      <div
        className="hero-gradient-enter pointer-events-none absolute inset-0"
        style={{ background: "var(--bc-hero-gradient)" }}
        aria-hidden
      />

      <Container className="relative z-10 grid min-h-[650px] grid-cols-1 pt-[var(--navbar-height)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-stretch lg:gap-6 xl:gap-10">
        <div className="flex items-center justify-center py-10 text-center sm:py-12 lg:justify-start lg:py-0 lg:text-left">
          {heading.start || heading.highlight || heading.end ? (
            <div className="hero-enter">
              <AboutInlineHeading
                as="h1"
                id="bc-hero-heading"
                parts={heading}
                className="max-w-xl text-balance text-h1"
              />
            </div>
          ) : (
            <h1 id="bc-hero-heading" className="sr-only">
              {label || "Body Composition"}
            </h1>
          )}
        </div>

        {image ? (
          <div className="relative mt-auto w-full shrink-0 lg:mt-0 lg:h-full lg:min-h-0">
            <div className="hero-image-enter leading-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:justify-end">
              <BodyCompositionHeroMedia image={image} hotspots={hotspots} />
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
