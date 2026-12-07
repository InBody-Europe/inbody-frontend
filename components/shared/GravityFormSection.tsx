import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { GravityForm } from "@/components/gravity-forms/GravityForm";
import { getGravityForm, type GravityFormData } from "@/lib/gravity-forms";

export type GravityFormSectionViewProps = {
  headingLine: string;
  headingHighlight: string;
  form: GravityFormData;
  /** Section DOM id (product gated form uses `download`). */
  id?: string;
};

/** Presentational panel — same markup as the former product gated form. */
export function GravityFormSectionView({
  headingLine,
  headingHighlight,
  form,
  id = "gravity-form-section",
}: GravityFormSectionViewProps) {
  const headingId = `${id}-heading`;
  const label = [headingLine, headingHighlight].filter(Boolean).join(" ");

  return (
    <section
      id={id}
      className="product-gated-form relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby={headingId}
    >
      <Container>
        <div className="mx-auto w-full max-w-3xl">
          <Reveal>
            <h2
              id={headingId}
              className="text-center text-h2 text-ink"
              aria-label={label || undefined}
            >
              <span className="!font-[300]">{headingLine}</span>
              <HeadingHighlight className="font-[700] text-primary">
                {headingHighlight}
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

type GravityFormSectionProps = {
  headingLine: string;
  headingHighlight: string;
  formId: number;
  id?: string;
};

/**
 * Server section: load a Gravity Form by ID and render the shared gated-form panel.
 * Returns null when the form cannot be loaded.
 */
export async function GravityFormSection({
  headingLine,
  headingHighlight,
  formId,
  id,
}: GravityFormSectionProps) {
  if (!(formId > 0)) return null;

  const line = headingLine.trim();
  const highlight = headingHighlight.trim();
  const form = await getGravityForm(formId);
  if (!form) return null;

  return (
    <GravityFormSectionView
      headingLine={line || "Get in"}
      headingHighlight={highlight || "touch"}
      form={form}
      id={id}
    />
  );
}
