import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContentSlider } from "@/components/shared/ContentSlider";
import type { LookinbodyWebSliderSlide } from "@/lib/graphql/lookinbody-web";

type LbwSlider1Props = {
  slides: LookinbodyWebSliderSlide[];
};

export function LbwSlider1({ slides }: LbwSlider1Props) {
  if (slides.length === 0) return null;

  return (
    <section className="lbw-slider-1 overflow-x-clip bg-white py-10 sm:py-14 lg:py-20">
      <Container>
        <Reveal>
          <ContentSlider
            slides={slides}
            headingLayout="inline"
            band
            imageFit="contain"
            imageOverlap
          />
        </Reveal>
      </Container>
    </section>
  );
}
