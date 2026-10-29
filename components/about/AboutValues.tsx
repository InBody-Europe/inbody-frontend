import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { AboutValuesCard } from "@/lib/graphql/about";
import type { HeadingParts } from "@/lib/text";

type AboutValuesProps = {
  heading: HeadingParts;
  cards: AboutValuesCard[];
};

export function AboutValues({ heading, cards }: AboutValuesProps) {
  if (!heading.start && !heading.highlight && !heading.end && cards.length === 0) {
    return null;
  }

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="about-values-heading"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <AboutInlineHeading
            id="about-values-heading"
            parts={heading}
            className="text-h2"
          />
        </Reveal>

        {cards.length > 0 ? (
          <ul className="mt-12 m-0 grid list-none gap-6 p-0 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {cards.map((card, index) => (
              <li key={`${card.title}-${index}`} className="min-w-0">
                <Reveal delay={index * 70} className="h-full">
                  <article className="about-value-card flex h-full flex-col overflow-hidden">
                    {card.image ? (
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface-muted">
                        <img
                          src={card.image.src}
                          alt={card.image.alt}
                          className="absolute inset-0 size-full object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col px-5 py-5 text-center sm:px-6 sm:py-6">
                      {card.title ? (
                        <h3 className="text-h4 font-bold text-primary">
                          {card.title}
                        </h3>
                      ) : null}
                      {card.description ? (
                        <p className="mt-3 flex-1 text-body text-ink">
                          {card.description}
                        </p>
                      ) : null}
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
