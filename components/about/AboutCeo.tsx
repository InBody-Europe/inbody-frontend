import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { AboutMedia } from "@/lib/graphql/about";
import type { HeadingParts } from "@/lib/text";

type AboutCeoProps = {
  heading: HeadingParts;
  paragraphs: string[];
  image: AboutMedia | null;
  background: AboutMedia | null;
};

export function AboutCeo({
  heading,
  paragraphs,
  image,
  background,
}: AboutCeoProps) {
  if (!heading.start && !heading.highlight && !heading.end && paragraphs.length === 0 && !image) {
    return null;
  }

  return (
    <section
      className="about-ceo relative overflow-x-clip bg-white pt-14 sm:pt-16 lg:pt-24"
      aria-labelledby="about-ceo-heading"
    >
      {background ? (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[22%] z-0 sm:top-[20%] lg:top-[18%]"
          style={{
            backgroundImage: `url(${background.src})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center bottom",
            backgroundSize: "cover",
          }}
          aria-hidden
        />
      ) : null}

      <Container className="relative z-10">
        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <Reveal className="min-w-0 self-end px-1 pb-14 text-center sm:pb-16 lg:pb-24 lg:text-left">
            <AboutInlineHeading
              id="about-ceo-heading"
              parts={heading}
              stackedHighlight
              className="text-h2"
            />

            {paragraphs.length > 0 ? (
              <div className="mx-auto mt-6 max-w-xl space-y-4 sm:mt-7 lg:mx-0">
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-body text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}
          </Reveal>

          {image ? (
            <Reveal
              delay={100}
              className="about-ceo-image-wrap relative z-10 mx-auto w-full max-w-md self-end lg:mx-0 lg:max-w-none lg:justify-self-end"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="about-ceo-image relative z-10 mx-auto block h-auto w-full max-w-[22rem] object-contain object-bottom sm:max-w-[26rem] lg:mr-0 lg:max-w-[30rem]"
              />
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
