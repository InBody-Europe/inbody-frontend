import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContentSlider } from "@/components/shared/ContentSlider";
import type { TouchHighlightsData } from "@/lib/graphql/product";

export function TouchHighlightsSection({ slides }: TouchHighlightsData) {
  if (slides.length === 0) return null;

  return (
    <section
      className="touch-highlights overflow-x-clip bg-white py-10 sm:py-14 lg:py-20"
      aria-label="InBody Touch highlights"
    >
      <Container>
        <Reveal>
          <ContentSlider
            slides={slides}
            imagePosition="left"
            textAlign="left"
            band
            bandClassName="product-intro-band"
            imageFit="contain"
            imageOverlap
            imageProminent
          />
        </Reveal>
      </Container>
    </section>
  );
}
