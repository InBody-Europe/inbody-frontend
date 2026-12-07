import { ProductHero } from "@/components/product/ProductHero";
import { TouchEcosystemSection } from "@/components/product/touch/TouchEcosystemSection";
import { TouchHighlightsSection } from "@/components/product/touch/TouchHighlightsSection";
import { TouchIntroSection } from "@/components/product/touch/TouchIntroSection";
import { TouchShowcaseSection } from "@/components/product/touch/TouchShowcaseSection";
import type {
  ProductHeroData,
  TouchEcosystemData,
  TouchHighlightsData,
  TouchIntroData,
  TouchShowcaseData,
} from "@/lib/graphql/product";

type InbodyTouchLayoutProps = {
  hero: ProductHeroData;
  touchIntro: TouchIntroData | null;
  touchEcosystem: TouchEcosystemData | null;
  touchShowcase: TouchShowcaseData | null;
  touchHighlights: TouchHighlightsData | null;
};

/**
 * Dedicated InBody Touch product layout.
 *
 * TODO(touch-layout): Wire remaining sections from ACF field group
 * "Product - Touch Layout" here (query + mappers + section components).
 */
export function InbodyTouchLayout({
  hero,
  touchIntro,
  touchEcosystem,
  touchShowcase,
  touchHighlights,
}: InbodyTouchLayoutProps) {
  return (
    <>
      <ProductHero {...hero} />
      {touchIntro ? <TouchIntroSection {...touchIntro} /> : null}
      {touchEcosystem ? <TouchEcosystemSection {...touchEcosystem} /> : null}
      {touchShowcase ? <TouchShowcaseSection {...touchShowcase} /> : null}
      {touchHighlights ? <TouchHighlightsSection {...touchHighlights} /> : null}
    </>
  );
}
