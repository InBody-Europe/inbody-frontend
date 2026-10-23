import { ProductOverviewCard } from "../../components/product-overview/ProductOverviewCard";

export function WithImage() {
  return (
    <ProductOverviewCard
      title="InBody 770"
      href="/product/inbody-770"
      description="Our most comprehensive body composition analyzer, trusted in clinics and research labs worldwide."
      image={{ src: "/sample-product-770.png", alt: "InBody 770 analyzer", width: 400, height: 600 }}
    />
  );
}

export function NoDescription() {
  return (
    <ProductOverviewCard
      title="InGrip"
      href="/product/inbody-ingrip"
      description={null}
      image={{ src: "/sample-product-ingrip.png", alt: "InBody InGrip device", width: 400, height: 600 }}
    />
  );
}
