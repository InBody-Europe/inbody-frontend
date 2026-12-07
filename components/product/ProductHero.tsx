import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import { Button } from "@/components/ui/Button";
import type { ProductHeroData } from "@/lib/graphql/product";

export function ProductHero({ title, tagline, cta, image }: ProductHeroData) {
  const headingLabel = tagline ? `${title}. ${tagline}` : title;
  // Cut-out assets often include a few empty pixels under the feet — nudge down
  // so the product sits on the hero floor (section overflow clips the excess).
  const imageLift =
    image?.height && image.height > 0
      ? `${(16 / image.height) * 100}%`
      : undefined;

  return (
    <section
      className="product-hero hero-under-nav relative overflow-hidden min-h-[min(100dvh,42rem)] lg:min-h-[100dvh]"
      aria-label={`${title} overview`}
    >
      <HeroNavTone fill="#B2B4B8" />
      <div className="product-hero-gradient pointer-events-none absolute" aria-hidden />

      <Container className="relative z-10 flex min-h-[inherit] flex-col pt-[calc(var(--navbar-height)+1.25rem)] lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-stretch lg:gap-x-10 lg:pt-[var(--navbar-height)] xl:gap-x-16">
        <div className="mx-auto flex min-w-0 flex-1 flex-col items-center justify-center py-6 text-center sm:py-8 lg:mx-0 lg:items-start lg:py-10 lg:text-left">
          <h1 className="hero-enter max-w-[18rem] sm:max-w-[24rem] lg:max-w-none" aria-label={headingLabel}>
            <span className="block text-h1 font-bold text-primary">{title}</span>
            {tagline ? (
              <span className="mt-2 block text-h1 !font-[300] text-ink sm:mt-3">{tagline}</span>
            ) : null}
          </h1>

          {cta ? (
            <div className="hero-enter hero-enter-delay-2 mt-6 sm:mt-8">
              <Button href={cta.url} target={cta.target} variant="primary" size="lg">
                {cta.title}
              </Button>
            </div>
          ) : null}
        </div>

        {image ? (
          <div className="relative mt-auto w-full shrink-0 lg:mt-0 lg:h-full lg:min-h-0">
            <div className="hero-image-enter leading-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:justify-end">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                preload
                unoptimized
                sizes="(max-width: 1023px) 75vw, 42vw"
                className="mx-auto block h-auto w-auto max-h-[min(48vh,26rem)] max-w-full object-contain object-bottom lg:mx-0 lg:max-h-[calc(100dvh-var(--navbar-height))] lg:max-w-none"
                style={imageLift ? { transform: `translateY(${imageLift})` } : undefined}
              />
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
