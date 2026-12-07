import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ProductOverviewCard } from "@/components/product-overview/ProductOverviewCard";
import type { ProductOverviewCard as ProductOverviewCardData } from "@/lib/graphql/product-overview";

type ProductOverviewCategoryProps = {
  id: string;
  heading: ReactNode;
  products: ProductOverviewCardData[];
  /** Accessories band stops partway down the cards. */
  shortBand?: boolean;
  /** Extra space below the hero (first section only). */
  leadSpacing?: boolean;
};

export function ProductOverviewCategory({
  id,
  heading,
  products,
  shortBand = false,
  leadSpacing = false,
}: ProductOverviewCategoryProps) {
  if (products.length === 0) return null;

  return (
    <section
      className={[
        "relative bg-white",
        leadSpacing ? "pt-14 sm:pt-16 lg:pt-20" : "pt-10 sm:pt-12 lg:pt-14",
      ].join(" ")}
      aria-labelledby={id}
    >
      <div className="relative pb-12 sm:pb-16 lg:pb-20">
        <div
          className={[
            "pointer-events-none absolute inset-x-0 top-0 product-intro-band",
            shortBand ? "h-[58%] max-h-[28rem]" : "bottom-0",
          ].join(" ")}
          aria-hidden
        />

        <Container className="relative z-10">
          <Reveal className="product-overview-category-heading mx-auto flex max-w-4xl items-center justify-center px-1 text-center">
            <h2 id={id} className="text-h2 !font-[300] text-ink">
              {heading}
            </h2>
          </Reveal>

          <div className="product-overview-category-grid">
            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:grid-cols-4 lg:gap-7 xl:gap-8">
              {products.map((product, index) => (
                <li key={product.href} className="min-w-0 w-full">
                  <Reveal delay={Math.min(index, 5) * 60} className="h-full">
                    <ProductOverviewCard {...product} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </section>
  );
}
