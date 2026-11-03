"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HotspotMarker } from "@/components/shared/HotspotMarker";
import type {
  BodyCompositionHotspot,
  BodyCompositionMedia,
} from "@/lib/graphql/body-composition";

const CYCLE_MS = 3400;
const ACCENT = "#971B2F";

type BodyCompositionHeroMediaProps = {
  image: BodyCompositionMedia;
  hotspots: BodyCompositionHotspot[];
};

export function BodyCompositionHeroMedia({
  image,
  hotspots,
}: BodyCompositionHeroMediaProps) {
  const hasHotspots = hotspots.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!hasHotspots || paused || hotspots.length < 2) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % hotspots.length);
    }, CYCLE_MS);

    return () => window.clearInterval(id);
  }, [hasHotspots, paused, hotspots.length]);

  return (
    <div
      className={[
        // Mobile: full-bleed width (cancel container pad). Desktop: fill the image column.
        "relative origin-bottom",
        "-mx-[var(--container-px)] w-screen max-w-none lg:mx-0 lg:w-full",
        hasHotspots ? "px-5 sm:px-8 lg:px-14 xl:px-16" : "",
        hasHotspots ? "cursor-pointer" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transform: "scale(1.12)" }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={1542}
        height={1029}
        unoptimized
        preload
        sizes="(max-width: 1023px) 100vw, 65vw"
        className="relative z-0 mx-auto block h-auto w-full object-contain object-bottom lg:mx-0"
      />

      {hasHotspots
        ? hotspots.map((hotspot, index) => (
            <HotspotMarker
              key={`${hotspot.label}-${hotspot.positionX}-${hotspot.positionY}-${index}`}
              hotspot={hotspot}
              active={index === activeIndex}
              accentColor={ACCENT}
              labelSide="auto"
              onEnter={() => {
                setPaused(true);
                setActiveIndex(index);
              }}
              onLeave={() => setPaused(false)}
            />
          ))
        : null}
    </div>
  );
}
