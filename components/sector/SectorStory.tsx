"use client";

// Sector story panel — 1–2 stacked media cards with optional front/back swap.
import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { OEmbedVideo } from "@/components/OEmbedVideo";
import { Reveal } from "@/components/Reveal";
import { SectorUpIcon } from "@/components/icons";
import type { SectorStoryCard, SectorStoryData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorStoryProps = SectorStoryData & {
  slug: string;
};

export function SectorStory({
  slug,
  headingLine1,
  headingHighlight,
  paragraphs,
  background,
  cards,
}: SectorStoryProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");
  const canSwap = cards.length === 2;
  const singleCard = cards.length === 1;
  const [frontIsFirst, setFrontIsFirst] = useState(true);

  if (cards.length === 0) return null;

  return (
    <section
      className="sector-story relative overflow-x-clip bg-white py-14 sm:py-20 lg:py-24"
      aria-labelledby="sector-story-heading"
    >
      <div className="relative">
        {background ? (
          <div
            className={[
              "sector-story-bg pointer-events-none absolute inset-y-0 right-0 z-0 hidden rounded-l-[20px] bg-cover bg-center bg-no-repeat lg:block",
              singleCard ? "w-[min(78%,48rem)] xl:w-[65%]" : "w-[min(72%,42rem)] xl:w-[60%]",
            ].join(" ")}
            style={{ backgroundImage: `url(${background.src})` }}
            aria-hidden
          />
        ) : null}

        <Container className="relative z-10">
          <div
            className={[
              "grid items-center gap-12 lg:items-stretch",
              singleCard
                ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20"
                : "lg:grid-cols-2 lg:gap-12 xl:gap-16",
            ].join(" ")}
          >
            <Reveal
              className={[
                "flex h-full min-w-0 items-center justify-center lg:justify-start",
                canSwap ? "lg:pt-10 xl:pt-14" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div
                className={[
                  "sector-story-stack relative mx-auto w-full lg:mx-0",
                    canSwap
                      ? "aspect-[5/4] max-h-[34rem] max-w-xl sm:aspect-[5/4] sm:max-h-[38rem] lg:max-h-[42rem] lg:max-w-none"
                      : "max-w-2xl lg:max-w-none",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {canSwap ? (
                  cards.map((card, index) => {
                    const isFront = frontIsFirst ? index === 0 : index === 1;
                    return (
                      <div
                        key={`${card.type}-${index}`}
                        className={[
                          "sector-story-card absolute left-0 top-0 w-[90%] sm:w-[92%]",
                          isFront ? "is-front" : "is-back",
                        ].join(" ")}
                      >
                        <StoryCardMedia card={card} />
                      </div>
                    );
                  })
                ) : (
                  <div className="sector-story-card relative w-full">
                    <StoryCardMedia card={cards[0]!} />
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={100} className="relative flex h-full min-w-0 flex-col justify-center">
              {background ? (
                <div
                  className="pointer-events-none absolute inset-0 -z-10 rounded-[20px] bg-cover bg-center bg-no-repeat lg:hidden"
                  style={{ backgroundImage: `url(${background.src})` }}
                  aria-hidden
                />
              ) : null}

              <div
                className={[
                  "relative text-center lg:text-left",
                  singleCard
                    ? "px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-12 xl:px-12 xl:py-14"
                    : "px-1 py-2 sm:px-2 lg:py-6 xl:py-8",
                ].join(" ")}
              >
                {headingLine1 || headingHighlight ? (
                  <h2
                    id="sector-story-heading"
                    className="text-balance text-h2 text-ink"
                    aria-label={headingLabel || undefined}
                  >
                    {headingLine1 ? (
                      <span className="!font-[300]">{headingLine1}</span>
                    ) : null}
                    {headingHighlight ? (
                      <HeadingHighlight className="font-[700]">
                        <span style={{ color: theme.accentColor }}>{headingHighlight}</span>
                      </HeadingHighlight>
                    ) : null}
                  </h2>
                ) : null}

                {paragraphs.length > 0 ? (
                  <div
                    className={[
                      "mt-5 space-y-4 sm:mt-6 lg:mr-auto lg:ml-0",
                      singleCard ? "max-w-2xl" : "max-w-xl",
                    ].join(" ")}
                  >
                    {paragraphs.map((paragraph, index) => (
                      <p key={index} className="text-body text-ink">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}

                {canSwap ? (
                  <div className="mt-8 flex items-center justify-center gap-5 text-ink sm:mt-10 lg:justify-start">
                    <button
                      type="button"
                      aria-label="Show previous story card"
                      onClick={() => setFrontIsFirst((value) => !value)}
                      className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
                    >
                      <SectorUpIcon className="size-10 -rotate-90 sm:size-11" />
                    </button>
                    <button
                      type="button"
                      aria-label="Show next story card"
                      onClick={() => setFrontIsFirst((value) => !value)}
                      className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
                    >
                      <SectorUpIcon className="size-10 rotate-90 sm:size-11" />
                    </button>
                  </div>
                ) : null}
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}

function StoryCardMedia({ card }: { card: SectorStoryCard }) {
  if (card.type === "video") {
    return (
      <OEmbedVideo
        embed={card.embed}
        className="aspect-video h-full w-full !rounded-[20px]"
      />
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
      <Image
        src={card.src}
        alt={card.alt}
        fill
        unoptimized
        sizes="(max-width: 1023px) 92vw, 42vw"
        className="rounded-[20px] object-cover"
      />
    </div>
  );
}
