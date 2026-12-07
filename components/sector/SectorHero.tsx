import Image from "next/image";
import { Container } from "@/components/Container";
import { SplitHeadingFlow } from "@/components/HeadingHighlight";
import { HeroNavTone } from "@/components/HeroNavTone";
import { Button } from "@/components/ui/Button";
import type { SectorHeroData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorHeroProps = SectorHeroData & {
  slug: string;
};

export function SectorHero({
  slug,
  headingLine1,
  headingHighlight,
  cta,
  ctaSecondary,
  image,
}: SectorHeroProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");

  const lineClass =
    theme.textTone === "white"
      ? "text-h1 !font-[300] text-white"
      : "text-h1 !font-[300] text-ink";
  const highlightClass = "text-h1 !font-[700]";
  // White heroes: highlight is white unless heroHighlightAccent keeps InBody red.
  const highlightStyle =
    theme.textTone === "white" && !theme.heroHighlightAccent
      ? { color: "#ffffff" }
      : { color: theme.accentColor };

  const hasButtons = Boolean(cta || ctaSecondary);

  return (
    <section
      className="sector-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="sector-hero-heading"
    >
      <HeroNavTone fill={theme.navTone} navStyle={theme.heroNavStyle} />

      {image ? (
        <div className="hero-bg-enter absolute inset-0" aria-hidden>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            unoptimized
            preload
            sizes="100vw"
            className="pointer-events-none h-full w-full object-cover"
          />
        </div>
      ) : null}

      {(theme.heroOverlayOpacity ?? 1) > 0 ? (
        <div
          className="sector-hero-gradient hero-gradient-enter pointer-events-none absolute inset-0"
          style={{
            background: theme.gradient,
            opacity: theme.heroOverlayOpacity ?? 1,
          }}
          aria-hidden
        />
      ) : null}

      <Container className="relative z-10 flex min-h-[650px] flex-col items-center justify-center pt-[var(--navbar-height)] pb-20 text-center sm:pb-24 lg:items-start lg:pb-28 lg:text-left">
        <h1
          id="sector-hero-heading"
          className="mx-auto max-w-4xl text-balance leading-[1.08] lg:mx-0"
          aria-label={headingLabel || undefined}
        >
          {headingLine1 || headingHighlight ? (
            <SplitHeadingFlow
              line1={headingLine1 ?? ""}
              highlight={headingHighlight}
              lineClassName={lineClass}
              highlightClassName={highlightClass}
              highlightStyle={highlightStyle}
              lineWrapperClassName="hero-enter"
              highlightWrapperClassName="hero-enter hero-enter-delay-1"
            />
          ) : null}
        </h1>

        {hasButtons ? (
          <div className="hero-enter hero-enter-delay-3 mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start">
            {cta ? (
              <Button
                href={cta.url}
                target={cta.target}
                size="lg"
                variant={theme.textTone === "white" ? "ghost" : "primary"}
              >
                {cta.title}
              </Button>
            ) : null}
            {ctaSecondary ? (
              <Button
                href={ctaSecondary.url}
                target={ctaSecondary.target}
                size="lg"
                variant="secondary"
              >
                {ctaSecondary.title}
              </Button>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
