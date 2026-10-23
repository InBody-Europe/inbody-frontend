import { SectorStory } from "../../components/sector/SectorStory";

export function TwoImageCards() {
  return (
    <SectorStory
      slug="pharmacy"
      headingLine1="In their own"
      headingHighlight="words"
      paragraphs={["Pharmacies across Europe use InBody to turn routine visits into ongoing wellness conversations."]}
      background={null}
      cards={[
        { type: "image", src: "/sample-sector-story-1.jpg", alt: "Pharmacist consulting a customer" },
        { type: "image", src: "/sample-sector-story-2.jpg", alt: "Customer reviewing their InBody Result Sheet" },
      ]}
    />
  );
}

export function SingleCard() {
  return (
    <SectorStory
      slug="fitness"
      headingLine1="One coach,"
      headingHighlight="real change"
      paragraphs={["A single InBody scan gave this trainer the data to rebuild a client's entire program."]}
      background={null}
      cards={[{ type: "image", src: "/sample-sector-story-solo.jpg", alt: "Personal trainer reviewing results with a client" }]}
    />
  );
}
