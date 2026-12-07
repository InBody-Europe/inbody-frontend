import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContentSlider } from "@/components/shared/ContentSlider";
import type { LookinbodyWebSliderSlide } from "@/lib/graphql/lookinbody-web";

type LbwSlider2Props = {
  slides: LookinbodyWebSliderSlide[];
};

export function LbwSlider2({ slides }: LbwSlider2Props) {
  if (slides.length === 0) return null;

  return (
    <section className="lbw-slider-2 overflow-x-clip bg-white py-10 sm:py-14 lg:py-20">
      <Container>
        <Reveal>
          <ContentSlider
            slides={slides}
            headingLayout="inline"
            band
            imageFit="contain"
            imagePosition="left"
            textAlign="left"
            imageOverlap
          />
        </Reveal>
      </Container>
    </section>
  );
}
