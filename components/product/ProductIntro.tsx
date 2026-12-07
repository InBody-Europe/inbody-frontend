import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import type { ProductIntroData } from "@/lib/graphql/product";

const LARGE_INTRO_IMAGE_SLUGS = new Set(["inbody-fra", "inbody-bwa2-0s"]);

export function ProductIntro({
  title,
  tagline,
  paragraphs,
  cta,
  image,
  productSlug,
}: ProductIntroData & { productSlug?: string }) {
  const isLargeIntroImage = productSlug ? LARGE_INTRO_IMAGE_SLUGS.has(productSlug) : false;
  return (
    <section
      className="product-intro relative overflow-x-clip bg-white py-10 sm:py-12 lg:py-20"
      aria-labelledby="product-intro-heading"
    >
      <div className="product-intro-band relative py-8 sm:py-10 lg:py-11 xl:py-12">
        <Container className="relative z-10 grid items-center gap-5 sm:gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-12">
          {image ? (
            <Reveal className="relative z-20 min-w-0 justify-self-center lg:justify-self-start">
              <div className={isLargeIntroImage ? "lg:-my-14 xl:-my-16" : "-mb-2 lg:-my-20 xl:-my-24"}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  unoptimized
                  sizes={
                    isLargeIntroImage
                      ? "(max-width: 1023px) 75vw, 36vw"
                      : "(max-width: 1023px) 55vw, 16rem"
                  }
                  className={[
                    "mx-auto block object-contain",
                    isLargeIntroImage
                      ? "h-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:mx-0 lg:h-[min(28rem,55vh)] lg:w-auto lg:max-w-none"
                      : "h-auto w-full max-w-[12.5rem] sm:max-w-[14rem] lg:mx-0 lg:max-w-[15rem] xl:max-w-[16.5rem]",
                  ].join(" ")}
                />
              </div>
            </Reveal>
          ) : null}

          <Reveal
            delay={100}
            className={`relative z-10 min-w-0 text-center lg:justify-self-end lg:text-left ${
              image ? "" : "lg:col-span-2 lg:max-w-2xl lg:justify-self-center"
            }`}
          >
            <div className="mx-auto max-w-md lg:mx-0 lg:max-w-xl">
              <h2 id="product-intro-heading" className="text-h2 font-bold tracking-normal text-primary">
                {title}
              </h2>

              {tagline ? (
                <p className="mt-1.5 text-h3 !font-[300] tracking-wide text-ink sm:mt-2">{tagline}</p>
              ) : null}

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
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
