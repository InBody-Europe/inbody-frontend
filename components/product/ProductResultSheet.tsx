import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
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

  // Narrow/tall assets (e.g. BPBIO) blow up in height when stretched to full column width.
  const isNarrowSheet = image ? image.width / image.height < 0.65 : false;

  const sheetShadow = "shadow-[0_10px_32px_rgba(15,15,15,0.12)]";
  const mobileSheetClass = [
    "mx-auto block object-contain",
    sheetShadow,
    isNarrowSheet
      ? "h-auto max-h-[min(28rem,70vh)] w-auto max-w-[min(92%,18rem)]"
      : "h-auto w-full",
  ].join(" ");
  const desktopSheetClass = [
    "block object-contain object-bottom",
    sheetShadow,
    isNarrowSheet
      ? "ml-auto h-auto max-h-[min(34rem,80vh)] w-auto max-w-[min(100%,22rem)]"
      : "h-auto w-full",
  ].join(" ");

  const copy = (
    <div className="mx-auto max-w-md lg:mx-0 lg:max-w-xl">
      <h2 id="product-result-sheet-heading" className="text-h2 text-ink">
        {headingStart ? <span className="!font-[300]">{headingStart}</span> : null}
        {headingHighlight ? (
          <HeadingHighlight className="font-[700] text-primary">
            {headingHighlight}
          </HeadingHighlight>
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
          <Button href={cta.url} target={cta.target} variant="primary">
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
        image
          ? isNarrowSheet
            ? "pb-10 sm:pb-12"
            : "pb-16 sm:pb-20"
          : "pb-10",
        image
          ? isNarrowSheet
            ? "lg:pb-0 lg:pt-20 xl:pt-24"
            : "lg:pb-0 lg:pt-36 xl:pt-44"
          : "lg:pb-0 lg:pt-36 xl:pt-44",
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
                className={[
                  "relative z-20 mx-auto -mb-16 sm:-mb-20 lg:hidden",
                  isNarrowSheet ? "w-auto" : "w-[min(92%,22rem)] sm:w-[min(90%,26rem)]",
                ].join(" ")}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  unoptimized
                  sizes={isNarrowSheet ? "18rem" : "(max-width: 1023px) 92vw, 26rem"}
                  className={mobileSheetClass}
                />
              </Reveal>

              {/* Desktop: taller than the band, anchored to the bottom edge */}
              <Reveal
                delay={100}
                className="relative z-20 hidden h-full min-h-[1px] w-full lg:block"
              >
                <div
                  className={
                    isNarrowSheet
                      ? "absolute bottom-0 right-0"
                      : "absolute bottom-0 right-0 w-[min(100%,42rem)] xl:w-[min(100%,48rem)]"
                  }
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    unoptimized
                    sizes={isNarrowSheet ? "22rem" : "48rem"}
                    className={desktopSheetClass}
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
