import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import type { ProductResultSheetData } from "@/lib/graphql/product";

export function ProductResultSheet({
  headingStart,
  headingHighlight,
  paragraphs,
  image,
  cta,
}: ProductResultSheetData) {
  if (
    !image &&
    !headingStart &&
    !headingHighlight &&
    paragraphs.length === 0 &&
    !cta
  ) {
    return null;
  }

  const copy = (
    <div className="mx-auto max-w-md lg:mx-0 lg:max-w-xl">
      <h2 id="product-result-sheet-heading" className="text-h2 text-ink">
        {headingStart ? <span className="!font-[300]">{headingStart}</span> : null}
        {headingStart && headingHighlight ? " " : null}
        {headingHighlight ? (
          <span className="font-[700] text-primary">{headingHighlight}</span>
        ) : null}
      </h2>

      {paragraphs.length > 0 ? (
        <div className="mt-5 space-y-4 sm:mt-6">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-body text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {cta ? (
        <div className="mt-7 flex justify-center sm:mt-8 lg:justify-start">
          <Button href={cta.url} target={cta.target}>
            {cta.title}
          </Button>
        </div>
      ) : null}
    </div>
  );

  return (
    <section
      className={[
        "product-result-sheet relative overflow-x-clip bg-white",
        // Mobile: room below for the sheet hanging out of the band
        image ? "pb-16 sm:pb-20" : "pb-10",
        // Desktop: room above for the sheet sticking out of the band top
        "lg:pb-0 lg:pt-36 xl:pt-44",
      ].join(" ")}
      aria-labelledby="product-result-sheet-heading"
    >
      <div className="product-intro-band relative">
        <Container
          className={`relative ${
            image ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 xl:gap-14" : ""
          }`}
        >
          <Reveal
            className={`relative z-10 px-1 pt-10 pb-6 text-center sm:pt-12 sm:pb-7 lg:px-0 lg:py-7 lg:text-left xl:py-8 ${
              image ? "" : "mx-auto max-w-2xl"
            }`}
          >
            {copy}
          </Reveal>

          {image ? (
            <>
              {/* Mobile / tablet: in-flow sheet, hangs below the band */}
              <Reveal
                delay={100}
                className="relative z-20 mx-auto w-[min(92%,22rem)] -mb-16 sm:w-[min(90%,26rem)] sm:-mb-20 lg:hidden"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  unoptimized
                  sizes="(max-width: 1023px) 92vw, 26rem"
                  className="mx-auto block h-auto w-full object-contain shadow-[0_10px_32px_rgba(15,15,15,0.12)]"
                />
              </Reveal>

              {/* Desktop: taller than the band, anchored to the bottom edge */}
              <Reveal
                delay={100}
                className="relative z-20 hidden h-full min-h-[1px] w-full lg:block"
              >
                <div className="absolute bottom-0 right-0 w-[min(100%,42rem)] xl:w-[min(100%,48rem)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    unoptimized
                    sizes="48rem"
                    className="block h-auto w-full object-contain object-bottom shadow-[0_10px_32px_rgba(15,15,15,0.12)]"
                  />
                </div>
              </Reveal>
            </>
          ) : null}
        </Container>
      </div>
    </section>
  );
}
