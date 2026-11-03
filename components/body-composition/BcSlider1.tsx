import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContentSlider } from "@/components/shared/ContentSlider";
import type { BodyCompositionSliderSlide } from "@/lib/graphql/body-composition";

type BcSlider1Props = {
  slides: BodyCompositionSliderSlide[];
};

export function BcSlider1({ slides }: BcSlider1Props) {
  if (slides.length === 0) return null;

  return (
    <section className="bc-slider-1 bg-white py-10 sm:py-14 lg:py-20">
      <Container>
        <Reveal>
          <ContentSlider slides={slides} />
        </Reveal>
      </Container>
    </section>
  );
}
