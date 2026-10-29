import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import type { ProductFeatureGridData } from "@/lib/graphql/product";

export function ProductFeatureGrid({
  headingLineStart,
  headingHighlight,
  features,
}: ProductFeatureGridData) {
  if (features.length === 0 && !headingLineStart && !headingHighlight) return null;

  return (
    <section
      className="product-feature-grid relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="product-features-heading"
    >
      <Container>
        <Reveal>
          <h2
            id="product-features-heading"
            className="text-center text-h2 text-ink"
          >
            <span className="!font-[300]">{headingLineStart}</span>
            <HeadingHighlight className="font-[700] text-primary">
              {headingHighlight}
            </HeadingHighlight>
          </h2>
        </Reveal>

        {features.length > 0 ? (
          <ul className="product-feature-list mt-14 m-0 grid list-none gap-x-6 gap-y-14 p-0 pt-8 sm:mt-16 sm:gap-x-8 sm:gap-y-16 lg:mt-20">
            {features.map((feature, index) => (
              <li key={feature.title || index} className="min-w-0">
                <Reveal delay={80 + index * 70} className="h-full">
                  <article className="product-feature-card relative flex h-full flex-col items-center px-5 pb-8 pt-12 text-center sm:px-6 sm:pb-9 sm:pt-14">
                    {feature.icon ? (
                      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
                        <Image
                          src={feature.icon.src}
                          alt={feature.icon.alt}
                          width={feature.icon.width}
                          height={feature.icon.height}
                          unoptimized
                          className="size-[4.75rem] object-contain sm:size-[5.25rem]"
                        />
                      </div>
                    ) : null}

                    <h3 className="product-feature-title text-h4 font-bold text-primary">
                      {feature.title || "\u00A0"}
                    </h3>

                    <div className="product-feature-copy mt-3 flex w-full max-w-sm flex-1 flex-col space-y-3 sm:mt-4">
                      {feature.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="text-body text-ink">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
