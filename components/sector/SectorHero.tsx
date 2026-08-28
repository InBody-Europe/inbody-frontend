import Image from "next/image";
import { Container } from "@/components/Container";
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
  image,
}: SectorHeroProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");

  const lineClass =
    theme.textTone === "white"
      ? "text-h1 !font-normal text-white"
      : "text-h1 !font-normal text-ink";
  const highlightClass =
    theme.textTone === "white"
      ? "text-h1 !font-[700] text-white"
      : "text-h1 !font-[700] text-primary";

  return (
    <section
      className="sector-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="sector-hero-heading"
    >
      <HeroNavTone fill={theme.navTone} navStyle={theme.heroNavStyle} />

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
        className="sector-hero-gradient pointer-events-none absolute inset-0"
        style={{ background: theme.gradient }}
        aria-hidden
      />

      <Container className="relative z-10 flex min-h-[650px] flex-col items-start justify-center pt-[var(--navbar-height)] pb-20 text-left sm:pb-24 lg:pb-28">
        <h1
          id="sector-hero-heading"
          className="hero-enter max-w-3xl"
          aria-label={headingLabel || undefined}
        >
          {headingLine1 ? (
            <span className={`block ${lineClass}`}>{headingLine1}</span>
          ) : null}
          {headingHighlight ? (
            <span className={`mt-2 block sm:mt-3 ${highlightClass}`}>
              {headingHighlight}
            </span>
          ) : null}
        </h1>

        {cta ? (
          <div className="hero-enter hero-enter-delay-2 mt-6 sm:mt-8">
            <Button href={cta.url} target={cta.target} size="lg">
              {cta.title}
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
