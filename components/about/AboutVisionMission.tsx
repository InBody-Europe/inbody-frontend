import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { AboutVisionMissionCard } from "@/lib/graphql/about";

type AboutVisionMissionProps = {
  cards: AboutVisionMissionCard[];
};

export function AboutVisionMission({ cards }: AboutVisionMissionProps) {
  if (cards.length === 0) return null;

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-label="Vision and mission"
    >
      <Container>
        <ul className="m-0 grid list-none gap-6 p-0 sm:gap-8 md:grid-cols-2 lg:gap-10">
          {cards.map((card, index) => (
            <li key={`${card.title}-${index}`}>
              <Reveal delay={index * 80} className="h-full">
                <article className="about-vision-card flex h-full flex-col items-center px-6 py-10 text-center sm:px-8 sm:py-12">
                  {card.icon ? (
                    <div className="size-[5.5rem] overflow-hidden rounded-full sm:size-[6.25rem]">
                      <img
                        src={card.icon.src}
                        alt={card.icon.alt}
                        className="size-full object-cover"
                      />
                    </div>
                  ) : null}

                  {card.title ? (
                    <h3 className="mt-6 text-h4 font-bold text-ink sm:mt-7">
                      {card.title}
                    </h3>
                  ) : null}

                  {card.description ? (
                    <p className="mt-4 max-w-md text-body text-ink sm:mt-5">
                      {card.description}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
