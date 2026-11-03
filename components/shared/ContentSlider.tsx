"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { SectorUpIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { joinHeadingParts, type HeadingParts } from "@/lib/text";

export type ContentSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  paragraphs: string[];
  cta: { url: string; title: string; target?: string } | null;
  image: { src: string; alt: string } | null;
};

type ContentSliderProps = {
  slides: ContentSlide[];
  className?: string;
  /** Image object-fit in the media column. Default cover (photos). Use contain for infographics. */
  imageFit?: "cover" | "contain";
};

const SWIPE_THRESHOLD_PX = 48;

function slideHeadingParts(slide: ContentSlide): HeadingParts {
  return {
    start: slide.headingStart,
    highlight: slide.headingHighlight,
    end: slide.headingEnd,
  };
}

export function ContentSlider({
  slides,
  className,
  imageFit = "cover",
}: ContentSliderProps) {
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = slides.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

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

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (count < 2 || touchStartX.current == null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX == null) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    step(delta < 0 ? 1 : -1);
  };

  if (count === 0) return null;

  const firstLabel = joinHeadingParts(slideHeadingParts(slides[0]));
  const showControls = count > 1;

  return (
    <div
      className={["content-slider outline-none", className].filter(Boolean).join(" ")}
      role="region"
      aria-roledescription="carousel"
      aria-label={firstLabel || "Content slider"}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Stack slides in one cell so the tallest sets height (no jump). */}
      <div className="relative grid">
        {slides.map((slide, index) => {
          const active = index === activeIndex;
          const parts = slideHeadingParts(slide);
          const hasHeading = Boolean(parts.start || parts.highlight || parts.end);

          return (
            <div
              key={`${slide.headingHighlight ?? ""}-${slide.headingStart ?? ""}-${index}`}
              className={[
                "col-start-1 row-start-1",
                active ? "relative z-10" : "z-0",
                reducedMotion
                  ? active
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                  : [
                      "transition-opacity duration-[var(--duration-button)] ease-[var(--ease-out)]",
                      active
                        ? "opacity-100"
                        : "pointer-events-none opacity-0",
                    ].join(" "),
              ].join(" ")}
              aria-hidden={!active}
              {...(!active ? ({ inert: true } as const) : {})}
            >
              <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
                <div className="min-w-0">
                  {hasHeading ? (
                    <AboutInlineHeading
                      as="h2"
                      parts={parts}
                      stackedHighlight
                      className="text-balance text-h2"
                    />
                  ) : null}

                  {slide.subheading ? (
                    <p className="mt-3 text-body font-[700] text-ink sm:mt-4">
                      {slide.subheading}
                    </p>
                  ) : null}

                  {slide.paragraphs.length > 0 ? (
                    <div
                      className={[
                        "max-w-xl space-y-4",
                        hasHeading || slide.subheading ? "mt-5 sm:mt-6" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {slide.paragraphs.map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex} className="text-body text-ink">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : null}

                  {slide.cta ? (
                    <div className="mt-6 sm:mt-8">
                      <Button href={slide.cta.url} target={slide.cta.target}>
                        {slide.cta.title}
                      </Button>
                    </div>
                  ) : null}
                </div>

                {slide.image ? (
                  <div
                    className={[
                      "relative aspect-[4/3] w-full overflow-hidden rounded-[20px]",
                      imageFit === "contain" ? "bg-white" : "bg-surface-muted",
                    ].join(" ")}
                  >
                    <Image
                      src={slide.image.src}
                      alt={slide.image.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className={[
                        "rounded-[20px]",
                        imageFit === "contain"
                          ? "object-contain object-center"
                          : "object-cover",
                      ].join(" ")}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {showControls ? (
        <div className="mt-8 flex items-center justify-center gap-4 text-ink sm:mt-10 sm:gap-5">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => step(-1)}
            className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
          >
            <SectorUpIcon className="size-9 -rotate-90 sm:size-10" />
          </button>

          <div className="flex items-center justify-center gap-2.5" role="group" aria-label="Slides">
            {slides.map((_, index) => (
              <button
                key={index}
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
