import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { ProductHighlight, ProductHighlightsData } from "@/lib/graphql/product";

function HighlightHeading({
  headingLine1,
  headingLine2,
  highlightedLine,
}: Pick<ProductHighlight, "headingLine1" | "headingLine2" | "highlightedLine">) {
  const line1Highlight = highlightedLine === "line_1";
  const line2Highlight = highlightedLine === "line_2";

  return (
    <h3 className="text-h2 tracking-normal">
      {headingLine1 ? (
        <span
          className={`block ${
            line1Highlight ? "font-[700] text-primary" : "!font-[300] text-ink"
          }`}
        >
          {headingLine1}
        </span>
      ) : null}
      {headingLine2 ? (
        <span
          className={`block ${
            line2Highlight ? "font-[700] text-primary" : "!font-[300] text-ink"
          }`}
        >
          {headingLine2}
        </span>
      ) : null}
    </h3>
  );
}

function HighlightRow({
  highlight,
  index,
}: {
  highlight: ProductHighlight;
  index: number;
}) {
  const imageLeft = highlight.imagePosition === "left";
  const hasImage = Boolean(highlight.image);

  return (
    <div className="product-highlight-row relative pt-10 sm:pt-12 md:pt-14 lg:pt-20 xl:pt-24">
      <div className="product-intro-band relative py-8 sm:py-9 md:py-10 lg:py-12 xl:py-14">
        <Container
          className={[
            "relative z-10 grid gap-8 sm:gap-9 md:gap-10",
            "lg:items-end lg:gap-12 xl:gap-16",
            hasImage
              ? imageLeft
                ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
                : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {highlight.image ? (
            <Reveal
              delay={80 + index * 40}
              className={[
                "relative z-20 min-w-0 justify-self-center",
                "lg:self-end",
                imageLeft
                  ? "lg:order-1 lg:justify-self-start"
                  : "lg:order-2 lg:justify-self-end",
              ].join(" ")}
            >
              {/*
                Mobile / tablet: width-driven, mild top overhang, keep gap to copy.
                Desktop: height-driven so wide assets match tall ones; -mb sits on band bottom.
              */}
              <div className="-mt-8 sm:-mt-10 md:-mt-12 lg:-mt-24 lg:-mb-12 xl:-mt-28 xl:-mb-14">
                <Image
                  src={highlight.image.src}
                  alt={highlight.image.alt}
                  width={highlight.image.width}
                  height={highlight.image.height}
                  unoptimized
                  sizes="(max-width: 1023px) 85vw, 36rem"
                  className={[
                    "mx-auto block object-contain object-bottom",
                    "h-auto w-full max-w-[17.5rem] sm:max-w-[19.5rem] md:max-w-[22rem]",
                    "lg:mx-0 lg:h-[24rem] lg:w-auto lg:max-w-full xl:h-[28rem]",
                  ].join(" ")}
                />
              </div>
            </Reveal>
          ) : null}

          <Reveal
            delay={120 + index * 40}
            className={[
              "relative z-10 min-w-0 justify-self-center text-center",
              "lg:self-center",
              imageLeft
                ? "lg:order-2 lg:justify-self-end lg:text-right"
                : "lg:order-1 lg:justify-self-start lg:text-left",
              hasImage ? "" : "lg:col-span-2 lg:max-w-2xl",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div
              className={[
                "mx-auto w-full max-w-md px-1 sm:px-2",
                "lg:mx-0 lg:max-w-lg lg:px-0",
                imageLeft ? "lg:ml-auto" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <HighlightHeading
                headingLine1={highlight.headingLine1}
                headingLine2={highlight.headingLine2}
                highlightedLine={highlight.highlightedLine}
              />

              {highlight.paragraphs.length > 0 ? (
                <div className="mt-5 space-y-4 sm:mt-6">
                  {highlight.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="text-body text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        </Container>
      </div>
    </div>
  );
}

export function ProductHighlights({ highlights }: ProductHighlightsData) {
  if (highlights.length === 0) return null;

  return (
    <section
      className="product-highlights relative overflow-x-clip bg-white pb-12 sm:pb-16 lg:pb-20"
      aria-label="Product highlights"
    >
      {highlights.map((highlight, index) => (
        <HighlightRow
          key={`${highlight.headingLine1}-${highlight.headingLine2}-${index}`}
          highlight={highlight}
          index={index}
        />
      ))}
    </section>
  );
}
