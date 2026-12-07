import {
  GravityFormSectionView,
  type GravityFormSectionViewProps,
} from "@/components/shared/GravityFormSection";

type ProductGatedFormProps = {
  headingLine1: string;
  headingHighlight: string;
  form: GravityFormSectionViewProps["form"];
};

/** @deprecated Prefer GravityFormSection — kept for design-sync previews with inline form data. */
export function ProductGatedForm({
  headingLine1,
  headingHighlight,
  form,
}: ProductGatedFormProps) {
  return (
    <GravityFormSectionView
      headingLine={headingLine1}
      headingHighlight={headingHighlight}
      form={form}
      id="download"
    />
  );
}
