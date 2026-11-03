import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { SectorOverviewCard } from "@/lib/graphql/sector-overview";

type SectorOverviewGridProps = {
  sectors: SectorOverviewCard[];
};

export function SectorOverviewGrid({ sectors }: SectorOverviewGridProps) {
  if (sectors.length === 0) return null;

  return (
    <section
      className="sector-overview-grid bg-white py-16 sm:py-20 lg:py-24"
      aria-label="InBody sectors"
    >
      <Container>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {sectors.map((sector, index) => (
            <li key={sector.uri} className="min-w-0">
              <Reveal delay={Math.min(index, 5) * 60}>
                <Link
                  href={sector.uri}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-surface-muted shadow-[0_0_13px_0_rgba(37,37,37,0.12)] outline-none transition-[box-shadow,transform] duration-[var(--duration-button)] ease-[var(--ease-button)] hover:shadow-[0_0_22px_0_rgba(37,37,37,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                >
                  {sector.image ? (
                    <Image
                      src={sector.image.src}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : null}

                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/35 to-transparent"
                    aria-hidden
                  />

                  <span className="absolute inset-x-0 bottom-0 z-10 p-5 text-h4 font-bold text-white sm:p-6">
                    {sector.title}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
