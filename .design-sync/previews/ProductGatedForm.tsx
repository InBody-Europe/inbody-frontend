import { ProductGatedForm } from "../../components/product/ProductGatedForm";
import type { GravityFormData } from "../../lib/gravity-forms";

const form: GravityFormData = {
  databaseId: 3,
  title: "Download the InBody 970 brochure",
  submitButtonText: "Download",
  fields: [
    {
      id: "1",
      databaseId: 1,
      type: "NAME",
      label: "Name",
      isRequired: true,
      layoutGridColumnSpan: 12,
      nameInputs: { firstPlaceholder: "First", lastPlaceholder: "Last" },
    },
    {
      id: "2",
      databaseId: 2,
      type: "EMAIL",
      label: "Work email",
      isRequired: true,
      layoutGridColumnSpan: 12,
      placeholder: "you@clinic.com",
    },
    {
      id: "3",
      databaseId: 3,
      type: "SELECT",
      label: "I am a...",
      isRequired: false,
      layoutGridColumnSpan: 12,
      placeholder: "Select one",
      choices: [
        { text: "Clinician", value: "clinician" },
        { text: "Fitness professional", value: "fitness" },
        { text: "Researcher", value: "researcher" },
      ],
    },
    {
      id: "4",
      databaseId: 4,
      type: "CONSENT",
      label: "Consent",
      checkboxLabel: "I agree to receive communications from InBody.",
      isRequired: true,
      layoutGridColumnSpan: 12,
    },
  ],
};

export function Default() {
  return <ProductGatedForm headingLine1="Get the full" headingHighlight="spec sheet" form={form} />;
}
