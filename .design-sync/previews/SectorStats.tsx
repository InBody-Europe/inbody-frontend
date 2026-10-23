import { SectorStats } from "../../components/sector/SectorStats";

export function Default() {
  return (
    <SectorStats
      slug="beauty"
      headingLine1="Composition insight"
      headingHighlight="that drives real results"
      paragraphs={["Track visceral fat, segmental lean mass, and body water trends over time."]}
      background={null}
      image={{ src: "/sample-sector-stats.jpg", alt: "Body composition scan silhouette" }}
      hotspots={[
        { label: "Skeletal Muscle Mass", value: "32.4 kg", positionX: 28, positionY: 35, whiteText: false },
        { label: "Percent Body Fat", value: "18.2%", positionX: 70, positionY: 55, whiteText: false },
        { label: "Visceral Fat Level", value: "6", positionX: 50, positionY: 80, whiteText: false },
      ]}
    />
  );
}
