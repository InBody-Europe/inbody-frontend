// Sector Device CTA — homepage Model CTA with sector background + accent.
import { ModelCtaBlock } from "@/components/ModelCtaBlock";
import type { SectorDeviceCtaData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorDeviceCtaProps = SectorDeviceCtaData & {
  slug: string;
};

export function SectorDeviceCta({ slug, background, ...block }: SectorDeviceCtaProps) {
  const theme = getSectorTheme(slug);

  return (
    <ModelCtaBlock
      {...block}
      background={background}
      highlightColor={theme.accentColor}
    />
  );
}
