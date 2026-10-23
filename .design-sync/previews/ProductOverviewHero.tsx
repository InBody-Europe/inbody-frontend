import { ProductOverviewHero } from "../../components/product-overview/ProductOverviewHero";

export function Default() {
  return (
    <ProductOverviewHero
      title="Products"
      image={{ src: "/sample-overview-hero.jpg", alt: "", width: 1600, height: 900 }}
    />
  );
}
