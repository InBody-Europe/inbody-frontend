import { SectorWhy } from "../../components/sector/SectorWhy";

const cards = [
  {
    icon: { src: "/sample-icon-accuracy.svg", alt: "" },
    title: "Clinically validated accuracy",
    description: "Direct segmental multi-frequency BIA, validated against DEXA across every major population group.",
  },
  {
    icon: { src: "/sample-icon-speed.svg", alt: "" },
    title: "Results in under 60 seconds",
    description: "No calipers, no waiting — a full composition analysis while your patient is still on the platform.",
  },
  {
    icon: { src: "/sample-icon-trend.svg", alt: "" },
    title: "Track change over time",
    description: "Lookin'Body Web keeps a full history so coaches and clinicians can chart progress visit over visit.",
  },
];

export function Default() {
  return (
    <SectorWhy slug="corporate" heading="Why choose" headingHighlight="InBody" cards={cards} />
  );
}
