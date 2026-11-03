import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { MediaContentSection } from "@/components/shared/MediaContentSection";
import type { BodyCompositionMuscleData } from "@/lib/graphql/body-composition";
import { joinHeadingParts } from "@/lib/text";

type BodyCompositionMuscleProps = BodyCompositionMuscleData;

export function BodyCompositionMuscle({
  image,
  background,
  heading,
  paragraphs,
  cta,
}: BodyCompositionMuscleProps) {
  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  if (!hasHeading && paragraphs.length === 0) return null;

  const label = joinHeadingParts(heading);

  return (
    <MediaContentSection
      className="bc-muscle"
      headingId="bc-muscle-heading"
      variant="cutout"
      media={image ? { type: "image", src: image.src, alt: image.alt } : null}
      background={background}
      paragraphs={paragraphs}
      cta={cta}
      align="right"
      mobileAlign="left"
      heading={
        hasHeading ? (
          <AboutInlineHeading
            as="h2"
            id="bc-muscle-heading"
            parts={heading}
            className="text-balance text-h2"
          />
        ) : (
          <h2 id="bc-muscle-heading" className="sr-only">
            {label || "Muscle and Fat"}
          </h2>
        )
      }
    />
  );
}
