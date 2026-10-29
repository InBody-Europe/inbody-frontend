// Sector contact — shared GravityForm; same panel treatment as product gated form.
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { GravityForm } from "@/components/gravity-forms/GravityForm";
import type { SectorContactData } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorContactProps = SectorContactData & {
  slug: string;
};

export function SectorContact({
  slug,
  headingLine1,
  headingHighlight,
  form,
}: SectorContactProps) {
  const theme = getSectorTheme(slug);
  const headingLabel = [headingLine1, headingHighlight].filter(Boolean).join(" ");

  return (
    <section
      className="relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="sector-contact-heading"
    >
      <Container>
        <div className="mx-auto w-full max-w-3xl">
          <Reveal>
            <h2
              id="sector-contact-heading"
              className="text-center text-h2 text-ink"
              aria-label={headingLabel || undefined}
            >
              <span className="!font-[300]">{headingLine1}</span>
              <HeadingHighlight className="font-[700]">
                <span style={{ color: theme.accentColor }}>{headingHighlight}</span>
              </HeadingHighlight>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="product-gated-form-panel mt-8 px-5 py-8 sm:mt-10 sm:px-8 sm:py-10 lg:mt-12 lg:px-10 lg:py-12">
              <GravityForm
                form={form}
                className="[&_.pt-1]:flex [&_.pt-1]:justify-center"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
