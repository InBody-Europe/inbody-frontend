import { ModelCtaBlock } from "../../components/ModelCtaBlock";
import type { ModelCtaProduct } from "../../lib/graphql/model-cta";

function placeholder(label: string, w = 480, h = 480) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#F0F0F1"/><text x="50%" y="50%" font-family="sans-serif" font-size="22" fill="#67767F" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const products: ModelCtaProduct[] = [
  {
    id: "1",
    title: "InBody 970",
    image: { src: placeholder("InBody 970"), alt: "InBody 970 device", width: 480, height: 480 },
  },
  {
    id: "2",
    title: "InBody 270",
    image: { src: placeholder("InBody 270"), alt: "InBody 270 device", width: 480, height: 480 },
  },
];

export function Default() {
  return (
    <ModelCtaBlock
      headingLineStart="Find the"
      headingHighlight="right InBody"
      headingLineEnd="for your practice"
      cta={{ url: "/product-overview", title: "Compare models" }}
      products={products}
    />
  );
}

export function WithBackgroundImage() {
  return (
    <ModelCtaBlock
      headingLineStart="Built for"
      headingHighlight="every setting"
      headingLineEnd=""
      cta={{ url: "/product-overview", title: "View all devices" }}
      products={products}
      background={{ src: placeholder("Band background", 1200, 400), alt: "" }}
    />
  );
}
