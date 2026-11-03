import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { WhyCard } from "@/components/shared/WhyCard";
import type { BodyCompositionCardsData } from "@/lib/graphql/body-composition";
import { joinHeadingParts } from "@/lib/text";

type BodyCompositionCardsProps = BodyCompositionCardsData;

export function BodyCompositionCards({ heading, cards }: BodyCompositionCardsProps) {
  if (cards.length === 0) return null;

  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  const label = joinHeadingParts(heading);

  return (
    <section
      className="bc-cards relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="bc-cards-heading"
    >
      <Container>
        {hasHeading ? (
          <Reveal className="mx-auto max-w-4xl text-center">
            <AboutInlineHeading
              as="h2"
              id="bc-cards-heading"
              parts={heading}
              className="text-balance text-h2"
            />
          </Reveal>
        ) : (
          <h2 id="bc-cards-heading" className="sr-only">
            {label || "Impact"}
          </h2>
        )}

        <Reveal className={hasHeading ? "mt-14 sm:mt-16 lg:mt-20" : undefined}>
          {/* TODO(content): icons are placeholders borrowed from Geriatrics (cards 1 and 4 share one) –
              replace in WP with the Figma icons. */}
          <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-14 p-0 pt-[4.5rem] sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 sm:pt-20 lg:grid-cols-4 lg:gap-x-6 xl:gap-x-8">
            {cards.map((card, index) => (
              <li key={`${card.title}-${index}`} className="min-w-0">
                <WhyCard card={card} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
