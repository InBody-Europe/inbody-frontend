import { Container } from "@/components/Container";
import { SplitHeadingFlow } from "@/components/HeadingHighlight";
import { OEmbedVideo } from "@/components/OEmbedVideo";
import { Reveal } from "@/components/Reveal";
import type { SectorIntroData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorIntroProps = SectorIntroData & {
  slug: string;
};

export function SectorIntro({
  slug,
  media,
  background,
  headingLine1,
  headingHighlight,
  paragraphs,
}: SectorIntroProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");

  const mediaFrame = (
    <div className="sector-intro-media-frame overflow-hidden rounded-[20px] shadow-[0_0_13px_0_rgba(37,37,37,0.12)]">
      {media.type === "image" ? (
        <img
          src={media.src}
          alt={media.alt}
          className="block h-full w-full object-cover"
        />
      ) : (
        <OEmbedVideo
          embed={media.embed}
          className="aspect-auto h-full w-full rounded-none bg-black"
        />
      )}
    </div>
  );

  return (
    <section
      className="sector-intro relative overflow-x-clip bg-white py-10 sm:py-14 lg:py-20"
      aria-labelledby="sector-intro-heading"
    >
      <div className="sector-intro-frame relative">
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
            <Reveal className="sector-intro-media relative z-20 flex min-w-0 items-center justify-center lg:justify-start">
              {mediaFrame}
            </Reveal>

            <Reveal delay={100} className="sector-intro-panel relative z-10 flex min-w-0 items-center">
              {background ? (
                <div
                  className="sector-intro-panel-bg pointer-events-none absolute inset-0 rounded-[20px] lg:hidden"
                  style={{ backgroundImage: `url(${background.src})` }}
                  aria-hidden
                />
              ) : null}

              <div className="sector-intro-copy relative z-10 w-full px-5 py-8 text-center sm:px-8 sm:py-10 md:px-10 lg:px-4 lg:py-12 lg:text-right xl:px-8 xl:py-14">
                {headingLine1 || headingHighlight ? (
                  <h2
                    id="sector-intro-heading"
                    className="text-h2 text-balance text-ink"
                    aria-label={headingLabel || undefined}
                  >
                    <SplitHeadingFlow
                      line1={headingLine1 ?? ""}
                      highlight={headingHighlight}
                      lineClassName="!font-[300]"
                      highlightClassName="font-[700]"
                      highlightStyle={{ color: theme.accentColor }}
                    />
                  </h2>
                ) : null}

                {paragraphs.length > 0 ? (
                  <div className="mx-auto mt-5 w-full max-w-2xl space-y-2 sm:mt-6 lg:ml-auto lg:mr-0">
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
