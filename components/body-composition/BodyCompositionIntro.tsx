import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { MediaContentSection } from "@/components/shared/MediaContentSection";
import type { BodyCompositionIntroData } from "@/lib/graphql/body-composition";
import { joinHeadingParts } from "@/lib/text";

type BodyCompositionIntroProps = BodyCompositionIntroData;

export function BodyCompositionIntro({
  media,
  background,
  heading,
  paragraphs,
  cta,
}: BodyCompositionIntroProps) {
  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  if (!hasHeading && paragraphs.length === 0) return null;

  const label = joinHeadingParts(heading);

  return (
    <MediaContentSection
      className="bc-intro"
      headingId="bc-intro-heading"
      media={media}
      background={background}
      paragraphs={paragraphs}
      cta={cta}
      align="right"
      mobileAlign="left"
      heading={
        hasHeading ? (
          <AboutInlineHeading
            as="h2"
            id="bc-intro-heading"
            parts={heading}
            stackedHighlight
            className="text-balance text-h2"
          />
        ) : (
          <h2 id="bc-intro-heading" className="sr-only">
            {label || "Introduction"}
          </h2>
        )
      }
    />
  );
}
