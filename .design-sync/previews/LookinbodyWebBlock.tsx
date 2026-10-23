import { LookinbodyWebBlock } from "../../components/product/LookinbodyWebBlock";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 16)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <LookinbodyWebBlock
      headingStart="Manage your clinic with"
      headingHighlight="LookinBody Web"
      paragraphs={[
        "Securely store, trend, and share patient results across your entire practice from any browser.",
      ]}
      image={{ src: img(420, 300, "LookinBody Web"), alt: "LookinBody Web dashboard", width: 420, height: 300 }}
    />
  );
}
