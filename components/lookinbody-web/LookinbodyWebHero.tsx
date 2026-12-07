import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { Button } from "@/components/ui/Button";
import type { LookinbodyWebHeroData } from "@/lib/graphql/lookinbody-web";
import { joinHeadingParts } from "@/lib/text";

type LookinbodyWebHeroProps = LookinbodyWebHeroData;

export function LookinbodyWebHero({
  heading,
  image,
  primaryCta,
  secondaryCta,
}: LookinbodyWebHeroProps) {
  const label = joinHeadingParts(heading);
  const hasButtons = Boolean(primaryCta || secondaryCta);

  return (
    <section
      className="lbw-hero hero-under-nav relative min-h-[650px] overflow-x-clip overflow-y-hidden bg-white"
      aria-labelledby="lbw-hero-heading"
    >
      <HeroNavTone fill="#B2B4B8" />

      <div
        className="hero-gradient-enter pointer-events-none absolute inset-0"
        style={{ background: "var(--lbw-hero-gradient)" }}
        aria-hidden
      />

      <Container className="relative z-10 grid min-h-[650px] grid-cols-1 pt-[var(--navbar-height)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-6 xl:gap-10">
        <div className="flex flex-col items-center justify-center py-10 text-center sm:py-12 lg:items-start lg:py-0 lg:text-left">
          <div className="hero-enter flex flex-col items-center gap-8 sm:gap-9 lg:items-start">
            {heading.start || heading.highlight || heading.end ? (
              <AboutInlineHeading
                as="h1"
                id="lbw-hero-heading"
                parts={heading}
                className="max-w-xl text-balance text-h1"
              />
            ) : (
              <h1 id="lbw-hero-heading" className="sr-only">
                {label || "Lookin'Body Web"}
              </h1>
            )}

            {hasButtons ? (
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                {primaryCta ? (
                  <Button
                    href={primaryCta.url}
                    target={primaryCta.target}
                    variant="primary"
                    size="lg"
                  >
                    {primaryCta.title}
                  </Button>
                ) : null}
                {secondaryCta ? (
                  <Button
                    href={secondaryCta.url}
                    target={secondaryCta.target}
                    variant="secondary"
                    size="lg"
                  >
                    {secondaryCta.title}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {image ? (
          <div className="relative mt-auto w-full shrink-0 lg:mt-0 lg:flex lg:h-full lg:min-h-0 lg:items-end lg:justify-end">
            <div className="hero-image-enter leading-none">
              <div className="relative -mx-[var(--container-px)] w-screen max-w-none lg:mx-0 lg:w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1400}
                  height={900}
                  unoptimized
                  preload
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  className="mx-auto block h-auto w-full object-contain object-bottom lg:mx-0"
                />
              </div>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
