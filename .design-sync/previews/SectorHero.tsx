import { SectorHero } from "../../components/sector/SectorHero";

export function Fitness() {
  return (
    <SectorHero
      slug="fitness"
      headingLine1="Body composition data"
      headingHighlight="built for performance coaching"
      cta={{ title: "Find a device", url: "/product-overview", target: undefined }}
      ctaSecondary={null}
      image={{ src: "/sample-sector-fitness.jpg", alt: "Athlete reviewing InBody results" }}
    />
  );
}

export function Medical() {
  return (
    <SectorHero
      slug="medical"
      headingLine1="Clinical-grade insight"
      headingHighlight="for every patient visit"
      cta={{ title: "Explore solutions", url: "/product-overview", target: undefined }}
      ctaSecondary={null}
      image={{ src: "/sample-sector-medical.jpg", alt: "Clinician reviewing body composition chart" }}
    />
  );
}
