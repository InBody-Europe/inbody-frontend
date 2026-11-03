import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContentSlider } from "@/components/shared/ContentSlider";
import type { BodyCompositionSliderSlide } from "@/lib/graphql/body-composition";

type BcSlider2Props = {
  slides: BodyCompositionSliderSlide[];
};

export function BcSlider2({ slides }: BcSlider2Props) {
  if (slides.length === 0) return null;

  return (
    <section className="bc-slider-2 bg-white py-10 sm:py-14 lg:py-20">
      <Container>
        <Reveal>
          <ContentSlider slides={slides} imageFit="contain" />
        </Reveal>
      </Container>
    </section>
  );
}
