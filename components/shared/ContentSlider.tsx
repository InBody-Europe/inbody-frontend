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
import { TextBlocks } from "@/components/shared/TextBlocks";
import { Button } from "@/components/ui/Button";
import {
  joinHeadingParts,
  paragraphsToBlocks,
  type HeadingParts,
  type TextBlock,
} from "@/lib/text";

export type ContentSlideButton = {
  url: string;
  title: string;
  target?: string;
  variant?: "primary" | "secondary" | "ghost";
};

export type ContentSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  /** Legacy paragraph strings (Body Composition / slider 1). */
  paragraphs: string[];
  /** Preferred body when lists are needed; takes precedence over `paragraphs`. */
  blocks?: TextBlock[];
  /** Legacy single CTA (Body Composition). Prefer `buttons` when order/variants matter. */
  cta: { url: string; title: string; target?: string } | null;
  /** Ordered CTAs with per-button variants. When set, replaces `cta`. */
  buttons?: ContentSlideButton[];
  image: { src: string; alt: string } | null;
  /** Optional certification / badge strip under copy. */
  badgesImage?: { src: string; alt: string } | null;
};

type ContentSliderProps = {
  slides: ContentSlide[];
  className?: string;
  /** Image object-fit in the media column. Default cover (photos). Use contain for infographics. */
  imageFit?: "cover" | "contain";
  /**
   * `highlightOwnLine` — highlight on its own line (Body Composition default).
   * `inline` — start + highlight + end flow on one wrapping line.
   */
  headingLayout?: "highlightOwnLine" | "inline";
  /** Full-bleed light grey band behind the slide content; controls stay below. */
  band?: boolean;
  /** Band background class. Default `bg-surface-muted`. */
  bandClassName?: string;
  /** Which column the image sits in on desktop. Default right. */
  imagePosition?: "left" | "right";
  /** Desktop copy alignment. Mobile stays left for readability when `right`. */
  textAlign?: "left" | "right";
  /** Let the image stick out above the grey band (cut-out monitors). */
  imageOverlap?: boolean;
  /** Larger product shot (overlap only) — origin bottom so feet stay on the band. */
  imageProminent?: boolean;
};

const SWIPE_THRESHOLD_PX = 48;
const SLIDE_FADE_MS = 420;

function slideHeadingParts(slide: ContentSlide): HeadingParts {
  return {
    start: slide.headingStart,
    highlight: slide.headingHighlight,
    end: slide.headingEnd,
  };
}

function slideButtons(slide: ContentSlide): ContentSlideButton[] {
  if (slide.buttons && slide.buttons.length > 0) return slide.buttons;
  if (slide.cta) {
    return [{ ...slide.cta, variant: "primary" }];
  }
  return [];
}

function slideBody(slide: ContentSlide): TextBlock[] {
  if (slide.blocks && slide.blocks.length > 0) return slide.blocks;
  return paragraphsToBlocks(slide.paragraphs);
}

export function ContentSlider({
  slides,
  className,
  imageFit = "cover",
  headingLayout = "highlightOwnLine",
  band = false,
  bandClassName = "bg-surface-muted",
  imagePosition = "right",
  textAlign = "left",
  imageOverlap = false,
  imageProminent = false,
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
  const stackedHighlight = headingLayout === "highlightOwnLine";
  const desktopText = textAlign === "right" ? "lg:text-right" : "lg:text-left";
  const desktopItems =
    textAlign === "right" ? "lg:items-end" : "lg:items-start";
  const desktopButtons =
    textAlign === "right" ? "lg:justify-end" : "lg:justify-start";

  const slideGrid = (
    <div className="relative grid">
      {slides.map((slide, index) => {
        const active = index === activeIndex;
        const parts = slideHeadingParts(slide);
        const hasHeading = Boolean(parts.start || parts.highlight || parts.end);
        const buttons = slideButtons(slide);
        const body = slideBody(slide);
        const badges = slide.badgesImage ?? null;

        const copy = (
          <div
            className={[
              "flex min-w-0 flex-col text-left",
              desktopText,
              desktopItems,
            ].join(" ")}
          >
            {hasHeading ? (
              <AboutInlineHeading
                as="h2"
                parts={parts}
                stackedHighlight={stackedHighlight}
                className="text-balance text-h2"
              />
            ) : null}

            {slide.subheading ? (
              <p className="mt-3 text-body !font-[900] text-ink sm:mt-4">
                {slide.subheading}
              </p>
            ) : null}

            {body.length > 0 ? (
              <TextBlocks
                blocks={body}
                align={textAlign}
                mobileAlign="left"
                className={[
                  "max-w-xl",
                  hasHeading || slide.subheading ? "mt-5 sm:mt-6" : "",
                  textAlign === "right" ? "lg:ml-auto lg:mr-0" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            ) : null}

            {buttons.length > 0 ? (
              <div
                className={[
                  "mt-6 flex flex-wrap items-center justify-start gap-3 sm:mt-8 sm:gap-4",
                  desktopButtons,
                ].join(" ")}
              >
                {buttons.map((button) => (
                  <Button
                    key={`${button.title}-${button.url}`}
                    href={button.url}
                    target={button.target}
                    variant={button.variant ?? "primary"}
                  >
                    {button.title}
                  </Button>
                ))}
              </div>
            ) : null}

            {badges ? (
              <div
                className={[
                  "mt-6 sm:mt-8",
                  textAlign === "right" ? "lg:self-end" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {/* Prefer the transparent local mark; WP upload is a raster-in-SVG with a baked white plate. */}
                <img
                  src={
                    badges.src.includes("HIPPAxISO")
                      ? "/images/hipaa-iso.png"
                      : badges.src
                  }
                  alt={badges.alt || "HIPAA and ISO 27001 certified"}
                  className="h-[3.25rem] w-auto object-contain object-left sm:h-16"
                />
              </div>
            ) : null}
          </div>
        );

        const media = slide.image ? (
          imageOverlap ? (
            // Cut-out: natural height, feet on the band bottom, top may overhang.
            // On mobile, order-last so the figure stands on the band under the copy.
            <div
              className={[
                "relative w-full self-end",
                imagePosition === "left" ? "order-2 lg:order-1" : "order-2",
                imageProminent ? "lg:-mt-10 xl:-mt-14" : "lg:-mt-16 xl:-mt-24",
              ].join(" ")}
            >
              <Image
                src={slide.image.src}
                alt={slide.image.alt}
                width={960}
                height={720}
                unoptimized
                sizes="(max-width: 1023px) 100vw, 50vw"
                className={[
                  "mx-auto block h-auto w-full object-contain object-bottom",
                  imageProminent
                    ? "max-h-[min(62vh,34rem)] origin-bottom sm:max-h-[min(66vh,38rem)] lg:max-h-[min(70vh,40rem)]"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            </div>
          ) : (
            <div
              className={[
                "relative aspect-[4/3] w-full overflow-hidden rounded-[20px]",
                imageFit === "contain"
                  ? band
                    ? "bg-transparent"
                    : "bg-white"
                  : "bg-surface-muted",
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
          )
        ) : null;

        const imageFirst = imagePosition === "left";
        const overlapCopy = (
          <div
            className={[
              "self-center pb-8 sm:pb-10 lg:pb-12",
              // Keep copy above the cut-out on mobile so the figure can sit on the band floor.
              imageFirst ? "order-1 lg:order-2" : "order-1",
            ].join(" ")}
          >
            {copy}
          </div>
        );

        return (
          <div
            key={`${slide.headingHighlight ?? ""}-${slide.subheading ?? ""}-${index}`}
            className={[
              "col-start-1 row-start-1",
              // Fill the shared stack height so cut-outs always sit on the band floor.
              imageOverlap ? "flex h-full min-h-full flex-col" : "",
              active ? "relative z-10" : "z-0",
              reducedMotion
                ? active
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
                : [
                    "transition-opacity ease-in-out motion-reduce:transition-none",
                    active
                      ? "opacity-100"
                      : "pointer-events-none opacity-0",
                  ].join(" "),
            ]
              .filter(Boolean)
              .join(" ")}
            style={
              reducedMotion
                ? undefined
                : { transitionDuration: `${SLIDE_FADE_MS}ms` }
            }
            aria-hidden={!active}
            {...(!active ? ({ inert: true } as const) : {})}
          >
            <div
              className={[
                "grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16",
                imageOverlap
                  ? "h-full flex-1 items-end"
                  : "items-center",
              ].join(" ")}
            >
              {imageFirst ? (
                <>
                  {media}
                  {imageOverlap ? overlapCopy : copy}
                </>
              ) : (
                <>
                  {imageOverlap ? overlapCopy : copy}
                  {media}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const controls = showControls ? (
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
  ) : null;

  // Overlap cut-outs sit flush on the band floor (pb-0); top padding leaves room to overhang.
  const bandPadding = imageOverlap
    ? "pb-0 pt-16 sm:pt-20 lg:pt-28"
    : "py-10 sm:py-12 lg:py-14";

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
      {band ? (
        <div
          className={[
            "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2",
            bandClassName,
            bandPadding,
          ].join(" ")}
        >
          <div className="site-container">{slideGrid}</div>
        </div>
      ) : (
        slideGrid
      )}

      {controls}
    </div>
  );
}
