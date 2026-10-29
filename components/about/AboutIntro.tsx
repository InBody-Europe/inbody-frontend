import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { AboutMedia } from "@/lib/graphql/about";
import type { HeadingParts } from "@/lib/text";

type AboutIntroProps = {
  heading: HeadingParts;
  paragraphs: string[];
  image: AboutMedia | null;
  background: AboutMedia | null;
};

export function AboutIntro({
  heading,
  paragraphs,
  image,
  background,
}: AboutIntroProps) {
  if (!heading.start && !heading.highlight && !heading.end && paragraphs.length === 0 && !image) {
    return null;
  }

  return (
    <section
      className="about-intro relative overflow-x-clip bg-white py-10 sm:py-14 lg:py-20"
      aria-labelledby="about-intro-heading"
    >
      <div className="relative">
        {background ? (
          <Reveal
            from="right"
            delay={100}
            className="sector-intro-panel-bg-screen pointer-events-none absolute inset-y-0 right-0 z-[1] hidden lg:block"
          >
            <div
              className="sector-intro-panel-bg h-full rounded-l-[20px]"
              style={{ backgroundImage: `url(${background.src})` }}
              aria-hidden
            />
          </Reveal>
        ) : null}

        <Container className="relative">
          <div className="sector-intro-shell grid items-stretch gap-8 sm:gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
            {image ? (
              <Reveal className="relative z-20 flex min-w-0 items-center justify-center lg:justify-start">
                <div className="sector-intro-media-frame overflow-hidden rounded-[20px] shadow-[0_0_13px_0_rgba(37,37,37,0.12)]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="block h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            ) : null}

            <Reveal
              delay={100}
              className="relative z-10 flex min-w-0 items-center lg:col-start-2"
            >
              {background ? (
                <div
                  className="sector-intro-panel-bg pointer-events-none absolute inset-0 rounded-[20px] lg:hidden"
                  style={{ backgroundImage: `url(${background.src})` }}
                  aria-hidden
                />
              ) : null}

              <div className="relative z-10 w-full px-5 py-8 text-center sm:px-8 sm:py-10 md:px-10 lg:px-4 lg:py-12 lg:text-right xl:px-8 xl:py-14">
                <AboutInlineHeading
                  id="about-intro-heading"
                  parts={heading}
                  className="text-balance text-h2"
                />

                {paragraphs.length > 0 ? (
                  <div className="mx-auto mt-5 w-full max-w-2xl space-y-4 sm:mt-6 lg:ml-auto lg:mr-0">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index} className="text-body text-ink">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
