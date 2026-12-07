import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { WhyCard } from "@/components/shared/WhyCard";
import type { LookinbodyWebCardsData } from "@/lib/graphql/lookinbody-web";
import { joinHeadingParts } from "@/lib/text";

type LookinbodyWebCardsProps = LookinbodyWebCardsData;

export function LookinbodyWebCards({ heading, cards }: LookinbodyWebCardsProps) {
  if (cards.length === 0) return null;

  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  const label = joinHeadingParts(heading);

  return (
    <section
      className="lbw-cards relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="lbw-cards-heading"
    >
      <Container>
        {hasHeading ? (
          <Reveal className="mx-auto max-w-4xl text-center">
            <AboutInlineHeading
              as="h2"
              id="lbw-cards-heading"
              parts={heading}
              className="text-balance text-h2"
            />
          </Reveal>
        ) : (
          <h2 id="lbw-cards-heading" className="sr-only">
            {label || "Impact"}
          </h2>
        )}

        <Reveal className={hasHeading ? "mt-14 sm:mt-16 lg:mt-20" : undefined}>
          {/* TODO(content): confirm all 5 icons are white; cards 2 and 5 are borrowed icons. */}
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-14 p-0 pt-[4.5rem] sm:gap-x-6 sm:gap-y-16 sm:pt-20 lg:gap-x-6 xl:gap-x-8">
            {cards.map((card, index) => (
              <li
                key={`${card.title}-${index}`}
                className="min-w-0 w-full sm:w-[calc((100%-1.5rem*2)/3)] lg:w-[calc((100%-1.5rem*4)/5)] xl:w-[calc((100%-2rem*4)/5)]"
              >
                <WhyCard
                  card={card}
                  iconCircle="brand"
                  titleTone="brand"
                  titleLines={2}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
