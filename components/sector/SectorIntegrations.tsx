import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { SectorIntegrationsData } from "@/lib/graphql/sector";

export function SectorIntegrations({
  heading,
  description,
  logos,
}: SectorIntegrationsData) {
  if (!heading && !description && logos.length === 0) return null;

  return (
    <section
      className="sector-integrations relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby={heading ? "sector-integrations-heading" : undefined}
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          {heading ? (
            <h2 id="sector-integrations-heading" className="text-h2 text-ink">
              {heading}
            </h2>
          ) : null}

          {description ? (
            <p className="mx-auto mt-5 max-w-2xl text-body text-ink-muted sm:mt-6">
              {description}
            </p>
          ) : null}
        </Reveal>

        {logos.length > 0 ? (
          <Reveal delay={80}>
            <ul className="mt-10 flex list-none flex-wrap items-center justify-center gap-x-12 gap-y-10 p-0 sm:mt-12 sm:gap-x-14 sm:gap-y-12 lg:mt-14 lg:gap-x-16">
              {logos.map((logo, index) => (
                <li key={`${logo.src}-${index}`} className="flex shrink-0 items-center justify-center">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={220}
                    height={72}
                    unoptimized
                    className="h-14 w-auto max-w-[12rem] object-contain sm:h-16 sm:max-w-[14rem] lg:h-[4.5rem] lg:max-w-[16rem]"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
