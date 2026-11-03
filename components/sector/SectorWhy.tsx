"use client";

// Sector "Why InBody" cards — BlogTeaser-style carousel when more than fit.
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { SectorUpIcon } from "@/components/icons";
import { WhyCard } from "@/components/shared/WhyCard";
import type { SectorWhyData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorWhyProps = SectorWhyData & {
  slug: string;
};

/** Cap at 3 on desktop so titles stay fully readable (no ellipsis). */
function maxVisibleForWidth(width: number) {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function SectorWhy({ slug, heading, headingHighlight, cards }: SectorWhyProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [heading, headingHighlight].filter(Boolean).join(" ");
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(Math.min(maxVisibleForWidth(window.innerWidth), Math.max(cards.length, 1)));
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [cards.length]);

  if (!heading && !headingHighlight && cards.length === 0) return null;

  const maxStartIndex = Math.max(0, cards.length - visibleCount);
  const currentIndex = Math.min(activeIndex, maxStartIndex);
  const pageCount = maxStartIndex + 1;

  const step = (delta: number) => {
    setActiveIndex((current) => {
      const next = current + delta;
      if (next < 0) return 0;
      if (next > maxStartIndex) return maxStartIndex;
      return next;
    });
  };

  return (
    <section
      className="sector-why relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="sector-why-heading"
    >
      <Container>
        {heading || headingHighlight ? (
          <Reveal className="mx-auto max-w-4xl text-center">
            <h2
              id="sector-why-heading"
              className="text-balance text-h2 text-ink"
              aria-label={headingLabel || undefined}
            >
              {heading ? <span className="!font-[300]">{heading}</span> : null}
              {headingHighlight ? (
                <HeadingHighlight className="font-[700]">
                  <span style={{ color: theme.accentColor }}>{headingHighlight}</span>
                </HeadingHighlight>
              ) : null}
            </h2>
          </Reveal>
        ) : null}

        {cards.length > 0 ? (
          <Reveal className="mt-14 sm:mt-16 lg:mt-20">
            <div className="overflow-hidden px-1 pb-2 pt-[4.5rem] sm:px-2 sm:pt-20">
              <ul
                className="m-0 flex list-none p-0 transition-transform duration-[var(--duration-button)] ease-[var(--ease-out)] motion-reduce:transition-none"
                style={{
                  transform: `translateX(-${(currentIndex * 100) / visibleCount}%)`,
                }}
              >
                {cards.map((card, index) => (
                  <li
                    key={`${card.title}-${index}`}
                    className="box-border shrink-0 px-2.5 sm:px-3"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <WhyCard card={card} />
                  </li>
                ))}
              </ul>
            </div>

            {pageCount > 1 ? (
              <div className="mt-7 flex flex-col items-center gap-3">
                <div className="flex items-center justify-center gap-5 text-ink">
                  <button
                    type="button"
                    aria-label="Previous reason"
                    onClick={() => step(-1)}
                    disabled={currentIndex === 0}
                    className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
                  >
                    <SectorUpIcon className="size-9 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next reason"
                    onClick={() => step(1)}
                    disabled={currentIndex >= maxStartIndex}
                    className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
                  >
                    <SectorUpIcon className="size-9 rotate-90" />
                  </button>
                </div>

                <div
                  className="flex items-center justify-center gap-2.5"
                  role="tablist"
                  aria-label="Why InBody cards"
                >
                  {Array.from({ length: pageCount }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      role="tab"
                      aria-label={`Show card group ${index + 1}`}
                      aria-selected={currentIndex === index}
                      onClick={() => setActiveIndex(index)}
                      className={[
                        "size-2 cursor-pointer rounded-full transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        currentIndex === index ? "bg-primary" : "bg-ink/25",
                      ].join(" ")}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
