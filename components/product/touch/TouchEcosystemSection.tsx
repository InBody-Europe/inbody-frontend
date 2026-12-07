import Image from "next/image";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { TouchEcosystemData } from "@/lib/graphql/product";

export function TouchEcosystemSection({
  heading,
  paragraphs,
  image,
}: TouchEcosystemData) {
  const hasHeading = Boolean(heading.highlight || heading.end);

  if (!hasHeading && paragraphs.length === 0 && !image) return null;

  return (
    <section
      className="relative bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="touch-ecosystem-heading"
    >
      <Container className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 xl:gap-16">
        <Reveal className="min-w-0 text-center lg:text-left">
          {hasHeading ? (
            <AboutInlineHeading
              as="h2"
              id="touch-ecosystem-heading"
              parts={heading}
              stackedHighlight
              className="text-balance text-h2"
            />
          ) : null}

          {paragraphs.length > 0 ? (
            <div className="mx-auto mt-5 max-w-xl space-y-4 sm:mt-6 lg:mx-0">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="text-body text-ink">
                  {paragraph}
                </p>
              ))}
            </div>
          ) : null}
        </Reveal>

        {image ? (
          <Reveal delay={100} className="min-w-0 justify-self-center lg:justify-self-end">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              sizes="(max-width: 1023px) 90vw, 55vw"
              className="mx-auto h-auto w-full max-w-xl object-contain lg:mx-0 lg:max-w-none"
            />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
