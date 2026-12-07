import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { MediaContentSection } from "@/components/shared/MediaContentSection";
import type { LookinbodyWebIntroData } from "@/lib/graphql/lookinbody-web";
import { joinHeadingParts } from "@/lib/text";

type LookinbodyWebIntroProps = LookinbodyWebIntroData;

export function LookinbodyWebIntro({
  media,
  background,
  heading,
  paragraphs,
  cta,
}: LookinbodyWebIntroProps) {
  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  if (!hasHeading && paragraphs.length === 0) return null;

  const label = joinHeadingParts(heading);

  return (
    <MediaContentSection
      className="lbw-intro"
      headingId="lbw-intro-heading"
      media={media}
      background={background}
      paragraphs={paragraphs}
      cta={cta}
      align="left"
      mobileAlign="left"
      heading={
        hasHeading ? (
          <AboutInlineHeading
            as="h2"
            id="lbw-intro-heading"
            parts={heading}
            className="text-balance text-h2"
          />
        ) : (
          <h2 id="lbw-intro-heading" className="sr-only">
            {label || "Introduction"}
          </h2>
        )
      }
    />
  );
}
