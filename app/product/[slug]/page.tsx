import { notFound } from "next/navigation";
import { InbodyAppBlock } from "@/components/product/InbodyAppBlock";
import { LookinbodyWebBlock } from "@/components/product/LookinbodyWebBlock";
import { ProductFeatureGrid } from "@/components/product/ProductFeatureGrid";
import { ProductHealthCorner } from "@/components/product/ProductHealthCorner";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductHighlights } from "@/components/product/ProductHighlights";
import { ProductIntro } from "@/components/product/ProductIntro";
import { ProductParameters } from "@/components/product/ProductParameters";
import { ProductResultSheet } from "@/components/product/ProductResultSheet";
import { InbodyTouchLayout } from "@/components/product/touch/InbodyTouchLayout";
import { GravityFormSection } from "@/components/shared/GravityFormSection";
import { getProductGlobalBlocks } from "@/lib/graphql/product-global-blocks";
import { getProductPage, getProductSlugs } from "@/lib/graphql/product";

export async function generateStaticParams() {
  return getProductSlugs();
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const [product, globalBlocks] = await Promise.all([
    getProductPage(slug),
    getProductGlobalBlocks(),
  ]);
  if (!product) notFound();

  if (product.layout === "touch") {
    return (
      <InbodyTouchLayout
        hero={product.hero}
        touchIntro={product.touchIntro}
        touchEcosystem={product.touchEcosystem}
        touchShowcase={product.touchShowcase}
        touchHighlights={product.touchHighlights}
      />
    );
  }

  return (
    <>
      <ProductHero {...product.hero} />
      {product.intro ? <ProductIntro {...product.intro} productSlug={slug} /> : null}
      {product.features ? <ProductFeatureGrid {...product.features} /> : null}
      {product.highlights ? (
        <ProductHighlights {...product.highlights} productSlug={slug} />
      ) : null}
      {product.parameters ? <ProductParameters {...product.parameters} /> : null}
      {product.healthCorner ? (
        <ProductHealthCorner {...product.healthCorner} />
      ) : null}
      {product.resultSheet ? (
        <ProductResultSheet {...product.resultSheet} />
      ) : null}
      {globalBlocks.lookinbodyWeb ? (
        <LookinbodyWebBlock {...globalBlocks.lookinbodyWeb} />
      ) : null}
      {globalBlocks.inbodyApp ? (
        <InbodyAppBlock {...globalBlocks.inbodyApp} />
      ) : null}
      {product.gatedForm ? (
        <GravityFormSection
          headingLine={product.gatedForm.headingLine1}
          headingHighlight={product.gatedForm.headingHighlight}
          formId={product.gatedForm.formId}
          id="download"
        />
      ) : null}
    </>
  );
}
