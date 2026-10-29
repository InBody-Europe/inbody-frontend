import { notFound } from "next/navigation";
import { ContactFormBlock } from "@/components/ContactFormBlock";
import { HeadingHighlight, HeadingWordSpace } from "@/components/HeadingHighlight";
import { ProductOverviewCategory } from "@/components/product-overview/ProductOverviewCategory";
import { ProductOverviewHero } from "@/components/product-overview/ProductOverviewHero";
import { getProductOverviewPage } from "@/lib/graphql/product-overview";

export default async function ProductOverviewPage() {
  const page = await getProductOverviewPage();
  if (!page) notFound();

  return (
    <>
      <ProductOverviewHero {...page.hero} />

      {page.analyzers ? (
        <ProductOverviewCategory
          id="product-overview-analyzers-heading"
          leadSpacing
          heading={
            <>
              {page.analyzers.headingStart}
              <HeadingHighlight className="font-[700] text-primary">
                {page.analyzers.headingHighlight}
              </HeadingHighlight>
              {page.analyzers.headingEnd ? ` ${page.analyzers.headingEnd}` : null}
            </>
          }
          products={page.analyzers.products}
        />
      ) : null}

      {page.accessories ? (
        <ProductOverviewCategory
          id="product-overview-accessories-heading"
          shortBand
          heading={
            <>
              <span className="font-[700] text-primary">
                {page.accessories.heading}
                <HeadingWordSpace />
              </span>
              <span className="font-[300] text-ink">{page.accessories.subheading}</span>
            </>
          }
          products={page.accessories.products}
        />
      ) : null}

      {page.contact ? <ContactFormBlock {...page.contact} /> : null}
    </>
  );
}
