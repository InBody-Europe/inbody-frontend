import { notFound } from "next/navigation";
import { ProductFeatureGrid } from "@/components/product/ProductFeatureGrid";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductHighlights } from "@/components/product/ProductHighlights";
import { ProductIntro } from "@/components/product/ProductIntro";
import { ProductParameters } from "@/components/product/ProductParameters";
import { getProductPage, getProductSlugs } from "@/lib/graphql/product";

export async function generateStaticParams() {
  return getProductSlugs();
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await getProductPage(slug);
  if (!product) notFound();

  return (
    <>
      <ProductHero {...product.hero} />
      {product.intro ? <ProductIntro {...product.intro} /> : null}
      {product.features ? <ProductFeatureGrid {...product.features} /> : null}
      {product.highlights ? <ProductHighlights {...product.highlights} /> : null}
      {product.parameters ? <ProductParameters {...product.parameters} /> : null}
    </>
  );
}
