import { notFound } from "next/navigation";
import { InbodyAppBlock } from "@/components/product/InbodyAppBlock";
import { LookinbodyWebBlock } from "@/components/product/LookinbodyWebBlock";
import { ProductFeatureGrid } from "@/components/product/ProductFeatureGrid";
import { ProductGatedForm } from "@/components/product/ProductGatedForm";
import { ProductHealthCorner } from "@/components/product/ProductHealthCorner";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductHighlights } from "@/components/product/ProductHighlights";
import { ProductIntro } from "@/components/product/ProductIntro";
import { ProductParameters } from "@/components/product/ProductParameters";
import { ProductResultSheet } from "@/components/product/ProductResultSheet";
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
      {product.gatedForm ? <ProductGatedForm {...product.gatedForm} /> : null}
    </>
  );
}
