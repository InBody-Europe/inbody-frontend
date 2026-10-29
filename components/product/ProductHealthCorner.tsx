import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import type { ProductHealthCornerData } from "@/lib/graphql/product";

export function ProductHealthCorner({
  headingStart,
  headingBold,
  paragraphs,
  image,
  imagePosition,
}: ProductHealthCornerData) {
  if (!image && !headingStart && !headingBold && paragraphs.length === 0) {
    return null;
  }

  const imageLeft = imagePosition === "left";
  const hasImage = Boolean(image);

  return (
    <section
      className="product-health-corner relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="product-health-corner-heading"
    >
      <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        {image ? (
          <Reveal
            className={[
              "relative min-w-0 justify-self-center",
              imageLeft ? "lg:order-1 lg:justify-self-start" : "lg:order-2 lg:justify-self-end",
            ].join(" ")}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              sizes="(max-width: 1023px) 90vw, 42rem"
              className="mx-auto h-auto w-full max-w-xl object-contain lg:mx-0 lg:max-w-none"
            />
          </Reveal>
        ) : null}

        <Reveal
          delay={100}
          className={[
            "min-w-0 text-center lg:text-left",
            imageLeft ? "lg:order-2" : "lg:order-1",
            hasImage ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-2xl",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <h2
            id="product-health-corner-heading"
            className="text-h2 text-ink"
          >
            {headingStart ? (
              <span className="!font-[300]">{headingStart}</span>
            ) : null}
            {headingBold ? (
              <HeadingHighlight className="font-[700] text-primary">
                {headingBold}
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
        </Reveal>
      </Container>
    </section>
  );
}
