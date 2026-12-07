import Image from "next/image";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import type { InbodyAppBlockData } from "@/lib/graphql/product-global-blocks";

export function InbodyAppBlock({
  headingStart,
  headingHighlight,
  paragraphs,
  image,
  storeButtons,
}: InbodyAppBlockData) {
  if (
    !image &&
    !headingStart &&
    !headingHighlight &&
    paragraphs.length === 0 &&
    storeButtons.length === 0
  ) {
    return null;
  }

  return (
    <section
      className="inbody-app-block relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="inbody-app-heading"
    >
      <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        <Reveal
          delay={100}
          className={`min-w-0 text-center lg:order-1 lg:text-left ${
            image ? "lg:justify-self-start" : "lg:col-span-2 lg:mx-auto lg:max-w-2xl"
          }`}
        >
          <div className="mx-auto max-w-md lg:mx-0 lg:max-w-lg">
            {headingStart || headingHighlight ? (
              <h2 id="inbody-app-heading" className="text-h2 text-ink">
                {headingStart ? (
                  <span className="!font-[300]">{headingStart}</span>
                ) : null}
                {headingHighlight ? (
                  <HeadingHighlight className="font-[700] text-primary">
                    {headingHighlight}
                  </HeadingHighlight>
                ) : null}
              </h2>
            ) : (
              <h2 id="inbody-app-heading" className="sr-only">
                InBody App
              </h2>
            )}

            {paragraphs.length > 0 ? (
              <div className="mt-5 space-y-4 sm:mt-6">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-body text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {storeButtons.length > 0 ? (
              <div
                className={[
                  "flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start",
                  paragraphs.length > 0 || headingStart || headingHighlight
                    ? "mt-6 sm:mt-7"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {storeButtons.map((button) => (
                  <a
                    key={button.store}
                    href={button.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 rounded-[4px] opacity-100 transition-opacity duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  >
                    <img
                      src={button.badgeSrc}
                      alt={button.alt}
                      height={48}
                      className="h-11 w-auto sm:h-12"
                    />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>

        {image ? (
          <Reveal
            className="relative min-w-0 justify-self-center lg:order-2 lg:justify-self-end"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              sizes="(max-width: 1023px) 90vw, 40rem"
              className="mx-auto h-auto w-full max-w-xl object-contain lg:mx-0 lg:max-w-none"
            />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
