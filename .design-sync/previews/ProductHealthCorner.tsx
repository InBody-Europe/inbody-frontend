import { ProductHealthCorner } from "../../components/product/ProductHealthCorner";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 16)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function ImageLeft() {
  return (
    <ProductHealthCorner
      headingStart="Supporting your"
      headingBold="healthcare journey"
      paragraphs={[
        "Track changes in body composition over time to guide treatment plans and lifestyle interventions.",
      ]}
      image={{ src: img(480, 420, "Health Corner"), alt: "Clinician reviewing results", width: 480, height: 420 }}
      imagePosition="left"
    />
  );
}

export function ImageRight() {
  return (
    <ProductHealthCorner
      headingStart="Built for the"
      headingBold="care team"
      paragraphs={["Share clear, visual results with patients in seconds."]}
      image={{ src: img(480, 420, "Health Corner"), alt: "Clinician reviewing results", width: 480, height: 420 }}
      imagePosition="right"
    />
  );
}
