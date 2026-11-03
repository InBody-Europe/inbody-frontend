import { SplitHeadingFlow } from "@/components/HeadingHighlight";
import { MediaContentSection } from "@/components/shared/MediaContentSection";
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

  return (
    <MediaContentSection
      className="sector-intro"
      headingId="sector-intro-heading"
      media={media}
      background={background}
      // Sector Intro keeps desktop-right + mobile-center (unchanged).
      align="right"
      paragraphs={paragraphs}
      heading={
        headingLine1 || headingHighlight ? (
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
        ) : null
      }
    />
  );
}
