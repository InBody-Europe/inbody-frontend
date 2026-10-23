import { SectorIntro } from "../../components/sector/SectorIntro";

export function ImageMedia() {
  return (
    <SectorIntro
      slug="medical"
      media={{ type: "image", src: "/sample-sector-intro.jpg", alt: "InBody device in a clinical setting" }}
      background={null}
      headingLine1="Precision you can"
      headingHighlight="trust at the bedside"
      paragraphs={[
        "InBody's clinical analyzers give practitioners objective, repeatable body composition data in under a minute.",
        "No calipers, no guesswork — just segmental muscle, fat, and water analysis your patients can see for themselves.",
      ]}
    />
  );
}

export function VideoMedia() {
  return (
    <SectorIntro
      slug="fitness"
      media={{ type: "video", embed: "https://www.youtube.com/watch?v=aqz-KE-bpKQ" }}
      background={{ src: "/sample-sector-intro-bg.jpg", alt: "" }}
      headingLine1="See the science"
      headingHighlight="behind every scan"
      paragraphs={["A 60-second measurement, built on 8-point tactile electrodes and direct segmental analysis."]}
    />
  );
}
