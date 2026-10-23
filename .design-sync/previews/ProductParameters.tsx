import { ProductParameters } from "../../components/product/ProductParameters";

function img(width: number, height: number, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#E9EAEC"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8A8D93" font-family="sans-serif" font-size="${Math.round(width / 14)}">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const parameters = [
  { title: "Body Water", description: "Total, intracellular, and extracellular water, segmented by body part.", note: null },
  { title: "Muscle Mass", description: "Skeletal muscle mass for each limb and the trunk.", note: null },
  { title: "Body Fat Mass", description: "Precise fat mass with percent body fat.", note: null },
  { title: "Visceral Fat Area", description: "Estimates fat surrounding internal organs.", note: "Reported in cm²" },
  { title: "Basal Metabolic Rate", description: "Calories burned at rest based on your body composition.", note: null },
  { title: "InBody Score", description: "A single score summarizing overall body composition balance.", note: null },
];

export function Default() {
  return (
    <ProductParameters
      headingStart="Measures every"
      headingHighlight="key parameter"
      image={{ src: img(480, 480, "InBody 970 Output"), alt: "InBody 970 result sheet", width: 480, height: 480 }}
      parameters={parameters}
    />
  );
}
