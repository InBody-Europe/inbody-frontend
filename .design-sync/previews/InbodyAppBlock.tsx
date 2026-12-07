import { InbodyAppBlock } from "../../components/product/InbodyAppBlock";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 16)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function Default() {
  return (
    <InbodyAppBlock
      headingStart="Results in your"
      headingHighlight="pocket"
      paragraphs={[
        "The InBody App lets patients and members track their progress over time, right from their phone.",
      ]}
      image={{ src: img(420, 520, "InBody App"), alt: "InBody mobile app screens", width: 420, height: 520 }}
      storeButtons={[]}
    />
  );
}

export function NoImage() {
  return (
    <InbodyAppBlock
      headingStart="Stay connected to"
      headingHighlight="your progress"
      paragraphs={["Available free on iOS and Android."]}
      image={null}
      storeButtons={[]}
    />
  );
}
