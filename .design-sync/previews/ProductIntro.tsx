import { ProductIntro } from "../../components/product/ProductIntro";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 16)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <ProductIntro
      title="InBody 970"
      tagline="Precision in every measurement"
      paragraphs={[
        "The InBody 970 delivers segmental body composition analysis in under 60 seconds, with no empirical estimations.",
        "Trusted by clinics, hospitals, and fitness professionals worldwide for its clinical-grade accuracy.",
      ]}
      cta={{ url: "/contact", title: "Download brochure", target: undefined }}
      image={{ src: img(260, 420, "InBody 970"), alt: "InBody 970 device", width: 260, height: 420 }}
    />
  );
}

export function NoImage() {
  return (
    <ProductIntro
      title="InBody Dial"
      tagline="Body composition, at home"
      paragraphs={["A compact analyzer built for daily tracking of weight, body fat, and muscle mass."]}
      cta={null}
      image={null}
    />
  );
}
