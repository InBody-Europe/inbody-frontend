import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { getTestimonialsByCategory } from "@/lib/graphql/testimonials";
import type { SectorTheme } from "@/lib/sector-theme";
import type { HeadingParts } from "@/lib/text";

/** Brand-default testimonial chrome: soft light gradient cards, #971B2F accents. */
export const DEFAULT_TESTIMONIAL_THEME: SectorTheme = {
  gradient: "#FFFFFF",
  navTone: "#971B2F",
  textTone: "default",
  heroNavStyle: "default",
  accentColor: "#971B2F",
  testimonialCardBackground:
    "linear-gradient(139deg, rgba(240, 240, 241, 0.50) 0%, #F7F7F8 49.84%, rgba(240, 240, 241, 0.50) 100.33%)",
  testimonialCardOpacity: 1,
  testimonialQuoteColor: "#971B2F",
};

type TestimonialsSectionProps = {
  categories: string[];
  /** Optional 3-part heading above the carousel (brand red highlight). */
  heading?: HeadingParts;
  /** When set, passed straight through to the carousel. Otherwise DEFAULT_TESTIMONIAL_THEME. */
  theme?: SectorTheme;
};

/**
 * Server wrapper: fetch testimonials by taxonomy slugs, then render the shared carousel.
 * Empty categories / empty result → null (no empty section).
 */
export async function TestimonialsSection({
  categories,
  heading,
  theme,
}: TestimonialsSectionProps) {
  const slugs = categories.map((slug) => slug.trim()).filter(Boolean);
  if (slugs.length === 0) return null;

  const testimonials = await getTestimonialsByCategory(slugs);
  if (testimonials.length === 0) return null;

  const resolvedTheme = theme ?? DEFAULT_TESTIMONIAL_THEME;
  const hasSectionHeading = Boolean(
    heading && (heading.start || heading.highlight || heading.end),
  );

  // Custom section heading: wrap carousel (without its built-in heading) so Reveal matches other sections.
  if (hasSectionHeading && heading) {
    return (
      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="testimonials-heading"
      >
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <AboutInlineHeading
              as="h2"
              id="testimonials-heading"
              parts={heading}
              className="text-balance text-h2"
            />
          </Reveal>
          <div className="mt-14 sm:mt-16 lg:mt-20">
            <TestimonialsCarousel
              testimonials={testimonials}
              theme={resolvedTheme}
              headingLine=""
              headingHighlight=""
              bare
            />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <TestimonialsCarousel
      testimonials={testimonials}
      theme={resolvedTheme}
    />
  );
}
