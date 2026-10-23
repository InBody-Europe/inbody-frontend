import { ProductResultSheet } from "../../components/product/ProductResultSheet";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 10)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <ProductResultSheet
      headingStart="A result sheet"
      headingHighlight="built for clarity"
      paragraphs={["One page, every key metric — easy for patients and clinicians to read at a glance."]}
      image={{ src: img(520, 600, "Result Sheet"), alt: "InBody result sheet example", width: 520, height: 600 }}
      cta={{ url: "/contact", title: "See a sample", target: undefined }}
    />
  );
}

export function NarrowSheet() {
  return (
    <ProductResultSheet
      headingStart="Compact results,"
      headingHighlight="full detail"
      paragraphs={["Even our smallest devices print a complete, professional result sheet."]}
      image={{ src: img(300, 560, "BPBIO"), alt: "InBody BPBIO result sheet", width: 300, height: 560 }}
      cta={null}
    />
  );
}
