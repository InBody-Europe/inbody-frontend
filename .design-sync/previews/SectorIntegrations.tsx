import { SectorIntegrations } from "../../components/sector/SectorIntegrations";

export function Default() {
  return (
    <SectorIntegrations
      heading="Works with your stack"
      description="Lookin'Body Web connects to the software your team already uses — EHR, scheduling, and gym management platforms."
      logos={[
        { src: "/sample-logo-1.svg", alt: "Partner integration 1" },
        { src: "/sample-logo-2.svg", alt: "Partner integration 2" },
        { src: "/sample-logo-3.svg", alt: "Partner integration 3" },
        { src: "/sample-logo-4.svg", alt: "Partner integration 4" },
      ]}
    />
  );
}

export function NoLogos() {
  return (
    <SectorIntegrations
      heading="Seamless data handoff"
      description="Export results directly to the records system your clinic already relies on."
      logos={[]}
    />
  );
}
