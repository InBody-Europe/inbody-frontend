import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import type { ProductOverviewHeroData } from "@/lib/graphql/product-overview";

export function ProductOverviewHero({ title, image }: ProductOverviewHeroData) {
  return (
    <section
      className="product-overview-hero hero-under-nav relative min-h-[650px] overflow-hidden"
      aria-labelledby="product-overview-hero-heading"
    >
      <HeroNavTone fill="#B2B4B8" />

      {image ? (
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          unoptimized
          preload
          sizes="100vw"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          aria-hidden
        />
      ) : null}

      <div className="product-overview-hero-gradient pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative z-10 flex min-h-[650px] flex-col items-center justify-center pt-[var(--navbar-height)] pb-20 text-center sm:pb-24 lg:items-start lg:pb-28 lg:text-left">
        <h1 id="product-overview-hero-heading" className="max-w-3xl">
          <span className="block text-h1 font-[700] text-primary">InBody</span>
          <span className="mt-2 block text-h1 !font-[300] text-ink sm:mt-3">{title}</span>
        </h1>
      </Container>
    </section>
  );
}
