import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { LookinbodyWebBlockData } from "@/lib/graphql/product-global-blocks";

export function LookinbodyWebBlock({
  headingStart,
  headingHighlight,
  paragraphs,
  image,
}: LookinbodyWebBlockData) {
  if (!image && !headingStart && !headingHighlight && paragraphs.length === 0) {
    return null;
  }

  return (
    <section
      className="lookinbody-web-block relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="lookinbody-web-heading"
    >
      <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        {image ? (
          <Reveal className="relative min-w-0 justify-self-center lg:justify-self-start">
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

        <Reveal
          delay={100}
          className={`min-w-0 text-center lg:text-left ${
            image ? "lg:justify-self-start" : "lg:col-span-2 lg:mx-auto lg:max-w-2xl"
          }`}
        >
          <div className={`mx-auto max-w-md lg:max-w-lg ${image ? "lg:mr-auto lg:ml-0" : ""}`}>
            <h2 id="lookinbody-web-heading" className="text-h2 text-ink">
              {headingStart ? (
                <span className="block !font-[300]">{headingStart}</span>
              ) : null}
              {headingHighlight ? (
                <span className="block font-[700] text-primary">{headingHighlight}</span>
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
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
