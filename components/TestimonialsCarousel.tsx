"use client";

// Shared testimonials carousel — taxonomy-driven, themed via sector accent tokens.
import { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { SectorUpIcon, TestimonialQuoteIcon } from "@/components/icons";
import type { Testimonial } from "@/lib/graphql/testimonials";
import { getSectorTheme, type SectorTheme } from "@/lib/sector-theme";

const AVATAR_SIZE = 88;

type TestimonialsCarouselProps = {
  testimonials: Testimonial[];
  /** Sector (or medical subsector) slug — resolves card background + quote color. */
  themeSlug?: string;
  /** When set, used as-is (skips getSectorTheme). */
  theme?: SectorTheme;
  headingLine?: string;
  headingHighlight?: string;
  /**
   * Skip the outer `<section>` + padding (parent already wraps).
   * Used when TestimonialsSection renders its own 3-part heading.
   */
  bare?: boolean;
};

function maxVisibleForWidth(width: number) {
  if (width >= 1024) return 4;
  if (width >= 768) return 2;
  return 1;
}

export function TestimonialsCarousel({
  testimonials,
  themeSlug,
  theme: themeProp,
  headingLine = "What our",
  headingHighlight = "customers say...",
  bare = false,
}: TestimonialsCarouselProps) {
  const theme = themeProp ?? getSectorTheme(themeSlug);
  const headingLabel = [headingLine, headingHighlight].filter(Boolean).join(" ");
  const showHeading = Boolean(headingLine || headingHighlight);
  const [visibleCount, setVisibleCount] = useState(1);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(
        Math.min(maxVisibleForWidth(window.innerWidth), Math.max(testimonials.length, 1)),
      );
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  const pageCount = Math.max(1, Math.ceil(testimonials.length / visibleCount));
  const currentPage = Math.min(pageIndex, pageCount - 1);

  const step = (delta: number) => {
    setPageIndex((current) => {
      const next = current + delta;
      if (next < 0) return 0;
      if (next > pageCount - 1) return pageCount - 1;
      return next;
    });
  };

  const carousel = (
    <>
      {showHeading ? (
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2
            id="testimonials-heading"
            className="text-balance text-h2 text-ink"
            aria-label={headingLabel || undefined}
          >
            {headingLine ? (
              <span className="!font-[300]">{headingLine}</span>
            ) : null}
            {headingHighlight ? (
              <HeadingHighlight className="font-[700]">
                <span style={{ color: theme.accentColor }}>
                  {headingHighlight}
                </span>
              </HeadingHighlight>
            ) : null}
          </h2>
        </Reveal>
      ) : null}

      <Reveal
        className={
          showHeading ? "mt-14 sm:mt-16 lg:mt-20" : undefined
        }
      >
        <div className="overflow-hidden px-1 pb-6 pt-[3.25rem] sm:px-2 sm:pb-7 sm:pt-14">
          <ul
            className="m-0 flex list-none p-0 transition-transform duration-[var(--duration-button)] ease-[var(--ease-out)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {testimonials.map((item) => (
              <li
                key={item.id}
                className="box-border shrink-0 px-2.5 sm:px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <TestimonialCard
                  item={item}
                  cardBackground={theme.testimonialCardBackground}
                  cardOpacity={theme.testimonialCardOpacity}
                  quoteColor={theme.testimonialQuoteColor}
                />
              </li>
            ))}
          </ul>
        </div>

        {pageCount > 1 ? (
          <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10">
            <div className="flex items-center justify-center gap-5 text-ink">
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={() => step(-1)}
                disabled={currentPage === 0}
                className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
              >
                <SectorUpIcon className="size-9 -rotate-90" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={() => step(1)}
                disabled={currentPage >= pageCount - 1}
                className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
              >
                <SectorUpIcon className="size-9 rotate-90" />
              </button>
            </div>

            <div
              className="flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Testimonial groups"
            >
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-label={`Show testimonial group ${index + 1}`}
                  aria-selected={currentPage === index}
                  onClick={() => setPageIndex(index)}
                  className={[
                    "size-2 cursor-pointer rounded-full transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    currentPage === index ? "bg-primary" : "bg-ink/25",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        ) : null}
      </Reveal>
    </>
  );

  if (bare) return carousel;

  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby={showHeading ? "testimonials-heading" : undefined}
    >
      <Container>{carousel}</Container>
    </section>
  );
}

function TestimonialCard({
  item,
  cardBackground,
  cardOpacity,
  quoteColor,
}: {
  item: Testimonial;
  cardBackground: string;
  cardOpacity: number;
  quoteColor: string;
}) {
  return (
    <article className="relative flex h-full flex-col items-center px-5 pb-8 pt-[calc(2.75rem+1.25rem)] text-center sm:px-6 sm:pb-9">
      <div
        className="pointer-events-none absolute inset-0 rounded-[15px]"
        style={{ background: cardBackground, opacity: cardOpacity }}
        aria-hidden
      />

      <span
        className="pointer-events-none absolute left-5 top-0 -translate-y-1/2 sm:left-6"
        style={{ color: quoteColor }}
        aria-hidden
      >
        <TestimonialQuoteIcon className="size-[1.6rem] sm:size-[1.9rem]" />
      </span>
      <span
        className="pointer-events-none absolute bottom-0 right-5 translate-y-1/2 rotate-180 sm:right-6"
        style={{ color: quoteColor }}
        aria-hidden
      >
        <TestimonialQuoteIcon className="size-[1.6rem] sm:size-[1.9rem]" />
      </span>

      {item.avatar ? (
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
          <Image
            src={item.avatar.src}
            alt={item.avatar.alt}
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
            unoptimized
            className="size-[4.5rem] rounded-full object-cover sm:size-[5.5rem]"
          />
        </div>
      ) : null}

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <h3 className="text-h4 font-bold text-ink">{item.name}</h3>

        <div className="mt-4 flex flex-1 flex-col justify-center space-y-3 text-body text-ink sm:mt-5">
          {item.quoteParagraphs.map((paragraph, index) => (
            <p key={`${item.id}-p-${index}`}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

