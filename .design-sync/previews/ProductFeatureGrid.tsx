import { ProductFeatureGrid } from "../../components/product/ProductFeatureGrid";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 6)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <ProductFeatureGrid
      headingLineStart="Engineered for"
      headingHighlight="clinical precision"
      features={[
        {
          title: "8-Point Tactile Electrodes",
          paragraphs: ["Delivers consistent, reproducible measurements without operator error."],
          icon: { src: img(76, 76, "01"), alt: "Electrodes icon", width: 76, height: 76 },
        },
        {
          title: "Segmental Analysis",
          paragraphs: ["Measures each arm, leg, and trunk independently for a complete picture."],
          icon: { src: img(76, 76, "02"), alt: "Segmental icon", width: 76, height: 76 },
        },
        {
          title: "60-Second Test",
          paragraphs: ["Fast, non-invasive results patients can act on immediately."],
          icon: { src: img(76, 76, "03"), alt: "Timer icon", width: 76, height: 76 },
        },
      ]}
    />
  );
}
