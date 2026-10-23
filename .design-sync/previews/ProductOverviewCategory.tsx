import { ProductOverviewCategory } from "../../components/product-overview/ProductOverviewCategory";

const products = [
  {
    title: "InBody 770",
    href: "/product/inbody-770",
    description: "Comprehensive body composition analysis for clinics and research.",
    image: { src: "/sample-product-770.png", alt: "InBody 770 analyzer", width: 400, height: 600 },
  },
  {
    title: "InBody BPBIO 750",
    href: "/product/inbody-bpbio-750",
    description: "Blood pressure and body composition in a single device.",
    image: { src: "/sample-product-bpbio750.png", alt: "InBody BPBIO 750 analyzer", width: 400, height: 600 },
  },
  {
    title: "InBody BSM170",
    href: "/product/inbody-bsm-170",
    description: "Child-friendly body composition analysis for schools and pediatrics.",
    image: { src: "/sample-product-bsm170.png", alt: "InBody BSM170 analyzer", width: 400, height: 600 },
  },
  {
    title: "InGrip",
    href: "/product/inbody-ingrip",
    description: "Portable grip strength dynamometer that syncs with InBody results.",
    image: { src: "/sample-product-ingrip.png", alt: "InBody InGrip device", width: 400, height: 600 },
  },
];

export function Default() {
  return (
    <ProductOverviewCategory id="analyzers-heading" heading="Body composition analyzers" products={products} />
  );
}

export function ShortBandLeadSpacing() {
  return (
    <ProductOverviewCategory
      id="accessories-heading"
      heading="Accessories"
      products={products.slice(0, 2)}
      shortBand
      leadSpacing
    />
  );
}
