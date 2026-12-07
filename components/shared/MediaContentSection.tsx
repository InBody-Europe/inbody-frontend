import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { OEmbedVideo } from "@/components/OEmbedVideo";
import { Reveal } from "@/components/Reveal";
import { TextBlocks } from "@/components/shared/TextBlocks";
import { Button } from "@/components/ui/Button";
import { paragraphsToBlocks } from "@/lib/text";

export type MediaContentMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; embed: string };

export type MediaContentCta = {
  url: string;
  title: string;
  target?: string;
};

type MediaContentSectionProps = {
  headingId: string;
  media: MediaContentMedia | null;
  background: { src: string; alt: string } | null;
  heading: ReactNode;
  paragraphs: string[];
  cta?: MediaContentCta | null;
  /** Desktop text alignment. Default left. */
  align?: "left" | "right";
  /** Mobile text alignment. Default center (sector Intro). */
  mobileAlign?: "left" | "center";
  /**
   * `card` — sector Intro / BC Intro media card + side panel bleed.
   * `cutout` — full-width band + transparent PNG that overlaps the band.
   */
  variant?: "card" | "cutout";
  className?: string;
};

export function MediaContentSection({
  headingId,
  media,
  background,
  heading,
  paragraphs,
  cta = null,
  align = "left",
  mobileAlign = "center",
  variant = "card",
  className,
}: MediaContentSectionProps) {
  const desktopText = align === "right" ? "lg:text-right" : "lg:text-left";
  const mobileText = mobileAlign === "left" ? "text-left" : "text-center";
  const paragraphsAlign =
    align === "right" ? "lg:ml-auto lg:mr-0" : "lg:mr-auto lg:ml-0";
  const paragraphsMobile =
    mobileAlign === "center" ? "mx-auto" : "mx-0";
  const ctaAlign = [
    mobileAlign === "center" ? "justify-center" : "justify-start",
    align === "right" ? "lg:justify-end" : "lg:justify-start",
  ].join(" ");

  const copy = (
    <div
      className={[
        "relative z-10 w-full",
        variant === "card"
          ? "sector-intro-copy px-5 py-8 sm:px-8 sm:py-10 md:px-10 lg:px-4 lg:py-12 xl:px-8 xl:py-14"
          : "px-1 py-2 sm:py-3 lg:py-4",
        mobileText,
        desktopText,
      ].join(" ")}
    >
      {heading}

      {paragraphs.length > 0 ? (
        <TextBlocks
          blocks={paragraphsToBlocks(paragraphs)}
          align={align}
          mobileAlign={mobileAlign === "center" ? "center" : "left"}
          className={[
            "mt-5 w-full max-w-2xl !space-y-2 sm:mt-6",
            paragraphsMobile,
            paragraphsAlign,
          ].join(" ")}
        />
      ) : null}

      {cta ? (
        <div className={["mt-6 flex sm:mt-8", ctaAlign].join(" ")}>
          <Button href={cta.url} target={cta.target} variant="primary">
            {cta.title}
          </Button>
        </div>
      ) : null}
    </div>
  );

  if (variant === "cutout") {
    const cutoutImage =
      media?.type === "image" ? (
        <Reveal className="relative z-20 flex min-w-0 justify-center lg:justify-start">
          {/* Desktop: larger than the shorter band so it overhangs top + bottom. */}
          <div className="w-full max-w-[17rem] sm:max-w-[19rem] lg:max-w-[30rem] lg:-my-28 xl:max-w-[32rem] xl:-my-32">
            <Image
              src={media.src}
              alt={media.alt}
              width={720}
              height={1100}
              unoptimized
              sizes="(max-width: 1023px) 70vw, 32rem"
              className="mx-auto block h-auto w-full object-contain object-bottom lg:mx-0"
            />
          </div>
        </Reveal>
      ) : null;

    return (
      <section
        className={[
          "relative overflow-x-clip bg-white py-12 sm:py-14 lg:py-24",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        aria-labelledby={headingId}
      >
        <div
          className="relative py-6 sm:py-7 lg:py-8 xl:py-9"
          style={
            background
              ? {
                  backgroundImage: `url(${background.src})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }
              : undefined
          }
        >
          <Container className="relative z-10">
            <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              {cutoutImage}
              <Reveal
                delay={100}
                className={[
                  "relative z-10 flex min-w-0 items-center",
                  !cutoutImage ? "lg:col-start-2" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {copy}
              </Reveal>
            </div>
          </Container>
        </div>
      </section>
    );
  }

  const mediaFrame = media ? (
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
  ) : null;

  return (
    <section
      className={[
        "relative overflow-x-clip bg-white py-10 sm:py-14 lg:py-20",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={headingId}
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
            {mediaFrame ? (
              <Reveal className="sector-intro-media relative z-20 flex min-w-0 items-center justify-center lg:justify-start">
                {mediaFrame}
              </Reveal>
            ) : null}

            <Reveal
              delay={100}
              className={[
                "sector-intro-panel relative z-10 flex min-w-0 items-center",
                !mediaFrame ? "lg:col-start-2" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {background ? (
                <div
                  className="sector-intro-panel-bg pointer-events-none absolute inset-0 rounded-[20px] lg:hidden"
                  style={{ backgroundImage: `url(${background.src})` }}
                  aria-hidden
                />
              ) : null}

              {copy}
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
