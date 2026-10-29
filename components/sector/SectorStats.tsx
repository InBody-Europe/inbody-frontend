"use client";

// Stats / device section — hotspots when present; plain two-column + optional CTA otherwise.
import { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import type { SectorStatsData, SectorStatsHotspot } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

const CYCLE_MS = 3400;

type SectorStatsProps = SectorStatsData & {
  slug: string;
};

function calloutSide(positionX: number): "left" | "right" | "below" {
  if (positionX < 38) return "left";
  if (positionX > 62) return "right";
  return "below";
}

export function SectorStats({
  slug,
  headingLine1,
  headingHighlight,
  paragraphs,
  background,
  image,
  imagePosition,
  cta,
  hotspots,
}: SectorStatsProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");
  const hasHotspots = hotspots.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [desktopHotspots, setDesktopHotspots] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktopHotspots(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!hasHotspots || !desktopHotspots || paused || hotspots.length < 2) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % hotspots.length);
    }, CYCLE_MS);

    return () => window.clearInterval(id);
  }, [hasHotspots, desktopHotspots, paused, hotspots.length]);

  // Hotspot figure stands on the band; copy stays centered so no-CTA doesn't jam text to the floor.
  const figureStandsOnBand = hasHotspots;

  const copy = (
    <Reveal
      className={[
        "min-w-0 px-1 text-center lg:text-left",
        figureStandsOnBand ? "self-center lg:py-8 xl:py-10" : "self-center",
      ].join(" ")}
    >
      {headingLine1 || headingHighlight ? (
        <h2
          id="sector-stats-heading"
          className="text-balance text-h2 text-ink"
          aria-label={headingLabel || undefined}
        >
          {headingLine1 ? (
            <span className="block !font-[300]">{headingLine1}</span>
          ) : null}
          {headingHighlight ? (
            <span
              className="mt-1 block font-[700] sm:mt-1.5"
              style={{ color: theme.accentColor }}
            >
              {headingHighlight}
            </span>
          ) : null}
        </h2>
      ) : null}

      {paragraphs.length > 0 ? (
        <div className="mx-auto mt-5 max-w-xl space-y-4 sm:mt-6 lg:mx-0">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-body text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {cta ? (
        <div className="mt-6 flex justify-center sm:mt-8 lg:justify-start">
          <Button href={cta.url} target={cta.target}>
            {cta.title}
          </Button>
        </div>
      ) : null}
    </Reveal>
  );

  const figure = image ? (
    <Reveal
      delay={100}
      className={[
        "relative z-10 mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none",
        // Stretch with the row, pin media to the bottom so it stands on the band.
        figureStandsOnBand
          ? "lg:flex lg:h-full lg:flex-col lg:justify-end"
          : "self-center",
        imagePosition === "left" ? "lg:justify-self-start" : "lg:justify-self-end",
      ].join(" ")}
    >
      <div
        className={[
          "sector-stats-figure relative mx-auto mb-0 w-full max-w-[28rem] lg:max-w-[32rem]",
          // Keep callout labels inside the column when the figure is flush to an edge.
          hasHotspots
            ? imagePosition === "left"
              ? "lg:ml-0 lg:mr-auto lg:pr-10 xl:pr-14"
              : "lg:mr-0 lg:ml-auto lg:pl-10 xl:pl-14"
            : imagePosition === "left"
              ? "lg:ml-0 lg:mr-auto"
              : "lg:mr-0 lg:ml-auto",
          hasHotspots && desktopHotspots ? "cursor-pointer" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={826}
          height={1322}
          unoptimized
          sizes="(max-width: 1023px) 90vw, 40vw"
          className="relative z-0 mx-auto block h-auto w-full object-contain object-bottom"
        />

        {hasHotspots && desktopHotspots
          ? hotspots.map((hotspot, index) => (
              <HotspotMarker
                key={`${hotspot.label}-${hotspot.positionX}-${hotspot.positionY}-${index}`}
                hotspot={hotspot}
                active={index === activeIndex}
                accentColor={theme.accentColor}
                onEnter={() => {
                  setPaused(true);
                  setActiveIndex(index);
                }}
                onLeave={() => setPaused(false)}
              />
            ))
          : null}
      </div>
    </Reveal>
  ) : null;

  const imageLeft = imagePosition === "left";

  return (
    <section
      className="sector-stats relative overflow-x-clip bg-white"
      aria-labelledby="sector-stats-heading"
    >
      <div className="relative">
        {background ? (
          <img
            src={background.src}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-bottom"
          />
        ) : null}

        <Container
          className={[
            "relative z-10 pt-10 sm:pt-12 lg:pt-16",
            // No CTA + hotspots: pb-0 so the figure stands on the band (not floating).
            cta ? "pb-12 sm:pb-14 lg:pb-16" : "pb-0",
          ].join(" ")}
        >
          <div
            className={[
              "grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16",
              figureStandsOnBand ? "items-stretch" : "items-center",
            ].join(" ")}
          >
            {imageLeft ? (
              <>
                {figure}
                {copy}
              </>
            ) : (
              <>
                {copy}
                {figure}
              </>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}

function HotspotMarker({
  hotspot,
  active,
  accentColor,
  onEnter,
  onLeave,
}: {
  hotspot: SectorStatsHotspot;
  active: boolean;
  accentColor: string;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const side = calloutSide(hotspot.positionX);
  const dotColor = active ? "#ffffff" : accentColor;

  return (
    <div
      className="sector-stats-hotspot absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${hotspot.positionX}%`, top: `${hotspot.positionY}%` }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <button
        type="button"
        className={[
          "sector-stats-dot relative flex size-3.5 cursor-pointer items-center justify-center rounded-full sm:size-4",
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
          active ? "sector-stats-dot-active" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ backgroundColor: dotColor, color: accentColor }}
        aria-label={`${hotspot.label}: ${hotspot.value}`}
        aria-pressed={active}
      >
        <span
          className="sector-stats-dot-halo pointer-events-none absolute inset-0 rounded-full"
          style={{ backgroundColor: active ? "#ffffff" : accentColor }}
          aria-hidden
        />
      </button>

      {(hotspot.label || hotspot.value) && (
        <div
          className={[
            "pointer-events-none absolute whitespace-nowrap",
            hotspot.whiteText ? "text-white" : "text-ink",
            side === "left" ? "right-[calc(100%+1.35rem)] top-1/2 -translate-y-1/2 text-right" : "",
            side === "right" ? "left-[calc(100%+1.35rem)] top-1/2 -translate-y-1/2 text-left" : "",
            side === "below" ? "left-1/2 top-[calc(100%+1.15rem)] -translate-x-1/2 text-center" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden={!active}
        >
          <div className={["sector-stats-callout", active ? "is-active" : ""].filter(Boolean).join(" ")}>
            {hotspot.label ? (
              <span className="block text-[0.8125rem] font-[700] leading-tight sm:text-sm">
                {hotspot.label}
              </span>
            ) : null}
            {hotspot.value ? (
              <span className="mt-0.5 block text-[0.9375rem] font-[900] leading-tight sm:text-base">
                {hotspot.value}
              </span>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
