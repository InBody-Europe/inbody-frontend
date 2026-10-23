import { ProductHero } from "../../components/product/ProductHero";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 16)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <ProductHero
      title="InBody 970"
      tagline="Advanced Body Composition Analyzer"
      cta={{ url: "/contact", title: "Request a quote", target: undefined }}
      image={{ src: img(520, 640, "InBody 970"), alt: "InBody 970 device", width: 520, height: 640 }}
    />
  );
}

export function NoImage() {
  return (
    <ProductHero
      title="InBody Dial"
      tagline="At-home body composition, simplified"
      cta={{ url: "/contact", title: "Learn more", target: undefined }}
      image={null}
    />
  );
}
