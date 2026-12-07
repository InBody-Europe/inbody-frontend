"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { Container } from "@/components/Container";
import { SectorUpIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { TouchShowcaseData } from "@/lib/graphql/product";
import { joinHeadingParts } from "@/lib/text";

const SWIPE_THRESHOLD_PX = 48;
const FADE_MS = 900;
const AUTOPLAY_MS = 7500;

function ShowcaseCarousel({ slides }: { slides: TouchShowcaseData["slides"] }) {
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = slides.length;
  const showControls = count > 1;
  const active = slides[activeIndex] ?? null;

  const goTo = useCallback(
    (index: number) => {
      if (count < 1) return;
      setActiveIndex(((index % count) + count) % count);
    },
    [count],
  );

  const step = useCallback(
    (delta: number) => {
      goTo(activeIndex + delta);
    },
    [activeIndex, goTo],
  );

  useEffect(() => {
    if (activeIndex >= count) setActiveIndex(0);
  }, [activeIndex, count]);

  useEffect(() => {
    if (count < 2) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [count, activeIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!showControls) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!showControls || touchStartX.current == null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    step(delta < 0 ? 1 : -1);
  };

  if (count === 0) return null;

  return (
    <div
      className="relative outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="InBody Touch devices"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* One pre-composed image at a time — ContentSlider-style opacity crossfade. */}
      <div className="relative mx-auto grid w-full max-w-4xl">
        {slides.map((slide, index) => {
          if (!slide.image) return null;
          const active = index === activeIndex;

          return (
            <div
              key={`${slide.title}-${index}`}
              className={[
                "col-start-1 row-start-1 flex items-center justify-center",
                active ? "relative z-10" : "z-0",
                "transition-opacity ease-in-out motion-reduce:transition-none",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              ].join(" ")}
              style={{ transitionDuration: `${FADE_MS}ms` }}
              aria-hidden={!active}
            >
              <img
                src={slide.image.src}
                alt={active ? slide.image.alt : ""}
                className="mx-auto block h-auto w-full max-w-3xl object-contain"
              />
            </div>
          );
        })}
      </div>

      {active?.title ? (
        <p className="relative z-10 mt-8 text-center text-h3 !font-[700] text-primary sm:mt-10">
          {active.title}
        </p>
      ) : null}

      {showControls ? (
        <div className="relative z-10 mt-6 flex items-center justify-center gap-4 text-ink sm:mt-8 sm:gap-5">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => step(-1)}
            className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
          >
            <SectorUpIcon className="size-9 -rotate-90 sm:size-10" />
          </button>

          <div className="flex items-center justify-center gap-2.5" role="group" aria-label="Slides">
            {slides.map((slide, index) => (
              <button
                key={`${slide.title}-dot-${index}`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goTo(index)}
                className={[
                  "size-2 cursor-pointer rounded-full transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  index === activeIndex ? "bg-primary" : "bg-ink/25",
                ].join(" ")}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next slide"
            onClick={() => step(1)}
            className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
          >
            <SectorUpIcon className="size-9 rotate-90 sm:size-10" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function TouchShowcaseSection({
  heading,
  textLeft,
  textRight,
  slides,
}: TouchShowcaseData) {
  const hasHeading = Boolean(heading.start || heading.highlight);
  const hasCopy = Boolean(textLeft || textRight);

  if (!hasHeading && !hasCopy && slides.length === 0) return null;

  const label = joinHeadingParts(heading);

  return (
    <section
      className="relative bg-white pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-20"
      aria-labelledby="touch-showcase-heading"
    >
      <Container>
        <Reveal className="mx-auto max-w-4xl text-center">
          {hasHeading ? (
            <AboutInlineHeading
              as="h2"
              id="touch-showcase-heading"
              parts={heading}
              className="text-balance text-h2"
            />
          ) : (
            <h2 id="touch-showcase-heading" className="sr-only">
              {label || "InBody Touch showcase"}
            </h2>
          )}

          {hasCopy ? (
            <div className="mt-6 grid gap-5 text-left sm:mt-8 sm:grid-cols-2 sm:gap-8 lg:gap-12">
              {textLeft ? <p className="text-body text-ink">{textLeft}</p> : null}
              {textRight ? <p className="text-body text-ink">{textRight}</p> : null}
            </div>
          ) : null}
        </Reveal>

        {slides.length > 0 ? (
          <Reveal delay={100} className="relative mt-12 sm:mt-16 lg:mt-20">
            <ShowcaseCarousel slides={slides} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
