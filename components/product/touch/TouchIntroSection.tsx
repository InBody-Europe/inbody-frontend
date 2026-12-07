"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { TouchIntroData } from "@/lib/graphql/product";

const CYCLE_MS = 5000;
const FADE_MS = 1100;

/** Last word on its own line; nowrap so a long first line can't wrap to a third. */
function TwoLineLabel({ label }: { label: string }) {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return label;

  return (
    <>
      <span className="whitespace-nowrap">{words.slice(0, -1).join(" ")}</span>
      <br />
      <span className="whitespace-nowrap">{words[words.length - 1]}</span>
    </>
  );
}

function RotatingImages({ images }: { images: TouchIntroData["rotatingImages"] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, CYCLE_MS);

    return () => window.clearInterval(id);
  }, [images.length]);

  if (images.length === 0) return null;

  if (images.length === 1) {
    const image = images[0];
    return (
      <img
        src={image.src}
        alt={image.alt}
        className="mx-auto block h-auto w-full max-w-md object-contain object-bottom lg:mx-0 lg:max-w-none"
      />
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
      {images.map((image, index) => (
        <img
          key={`${image.src}-${index}`}
          src={image.src}
          alt={image.alt}
          style={{ transitionDuration: `${FADE_MS}ms` }}
          className={[
            "block h-auto w-full object-contain object-bottom transition-opacity ease-in-out motion-reduce:transition-none",
            index === 0 ? "relative" : "absolute inset-x-0 bottom-0",
            index === activeIndex ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ))}
    </div>
  );
}

export function TouchIntroSection({
  headingStart,
  headingHighlight,
  headingEnd,
  paragraphs,
  roiLabel,
  icons,
  rotatingImages,
}: TouchIntroData) {
  const line1 = [headingStart, headingEnd].filter(Boolean).join(" ").trim() || null;
  const headingLabel = [line1, headingHighlight].filter(Boolean).join(" ");

  if (
    !line1 &&
    !headingHighlight &&
    paragraphs.length === 0 &&
    !roiLabel &&
    icons.length === 0 &&
    rotatingImages.length === 0
  ) {
    return null;
  }

  return (
    <section
      className="touch-intro relative overflow-x-clip bg-white pt-24 sm:pt-32 lg:pt-44"
      aria-labelledby="touch-intro-heading"
    >
      {/* Band is shorter than the left images; images stand on its bottom edge. */}
      <div className="product-intro-band relative">
        <Container className="relative z-10 grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-end lg:gap-12 xl:gap-16">
          {rotatingImages.length > 0 ? (
            <Reveal className="relative z-20 min-w-0 justify-self-center self-end lg:justify-self-start">
              <div className="-mt-8 sm:-mt-10 lg:-mt-16 xl:-mt-20">
                <RotatingImages images={rotatingImages} />
              </div>
            </Reveal>
          ) : null}

          <Reveal
            delay={100}
            className={`min-w-0 py-8 text-center sm:py-10 lg:py-11 lg:text-left xl:py-12 ${
              rotatingImages.length > 0
                ? ""
                : "lg:col-span-2 lg:max-w-2xl lg:justify-self-center"
            }`}
          >
            {line1 || headingHighlight ? (
              <h2
                id="touch-intro-heading"
                className="text-balance text-h2 text-ink"
                aria-label={headingLabel || undefined}
              >
                {line1 ? <span className="block !font-[300]">{line1}</span> : null}
                {headingHighlight ? (
                  <span className="mt-1 block font-[700] text-primary sm:mt-1.5">
                    {headingHighlight}
                  </span>
                ) : null}
              </h2>
            ) : null}

            {paragraphs.length > 0 ? (
              <div className="mx-auto mt-5 max-w-xl space-y-4 sm:mt-6 lg:mx-0">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-body text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {roiLabel ? (
              <p className="mx-auto mt-7 max-w-xl text-body !font-[700] text-ink sm:mt-8 lg:mx-0">
                {roiLabel}
              </p>
            ) : null}

            {icons.length > 0 ? (
              <ul className="mx-auto mt-5 grid max-w-xl list-none grid-cols-1 gap-x-6 gap-y-5 p-0 sm:mt-6 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                {icons.map((item, index) => (
                  <li
                    key={`${item.label}-${index}`}
                    className="flex items-start justify-center gap-3 text-center lg:justify-start lg:text-left"
                  >
                    {item.icon ? (
                      <img
                        src={item.icon.src}
                        alt={item.icon.alt}
                        className="mt-0.5 size-10 shrink-0 object-contain sm:size-11"
                      />
                    ) : null}
                    {item.label ? (
                      <span className="text-body !font-[700] text-ink">
                        <TwoLineLabel label={item.label} />
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
