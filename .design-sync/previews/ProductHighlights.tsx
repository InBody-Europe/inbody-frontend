import { ProductHighlights } from "../../components/product/ProductHighlights";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 14)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function TwoHighlights() {
  return (
    <ProductHighlights
      highlights={[
        {
          headingLine1: "Built for the",
          headingLine2: "clinical setting",
          highlightedLine: "line_2",
          imagePosition: "left",
          paragraphs: ["A rugged, reliable analyzer designed for daily use in busy clinics and hospitals."],
          image: { src: img(380, 420, "InBody 970"), alt: "InBody 970", width: 380, height: 420 },
        },
        {
          headingLine1: "Results you can",
          headingLine2: "trust, every time",
          highlightedLine: "line_1",
          imagePosition: "right",
          paragraphs: ["No empirical estimations — every result is a direct, segmental measurement."],
          image: { src: img(380, 420, "Result Sheet"), alt: "InBody Result Sheet", width: 380, height: 420 },
        },
      ]}
    />
  );
}
