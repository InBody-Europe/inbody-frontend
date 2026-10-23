import { SectorContact } from "../../components/sector/SectorContact";
import type { GravityFormData } from "../../lib/gravity-forms/types";

const form: GravityFormData = {
  databaseId: 4,
  title: "Sector contact",
  submitButtonText: "Send message",
  fields: [
    {
      id: "1",
      databaseId: 1,
      type: "NAME",
      label: "Name",
      isRequired: true,
      layoutGridColumnSpan: 12,
      nameInputs: { firstPlaceholder: "First name", lastPlaceholder: "Last name" },
    },
    {
      id: "2",
      databaseId: 2,
      type: "EMAIL",
      label: "Work email",
      isRequired: true,
      layoutGridColumnSpan: 6,
      placeholder: "you@company.com",
    },
    {
      id: "3",
      databaseId: 3,
      type: "PHONE",
      label: "Phone",
      isRequired: false,
      layoutGridColumnSpan: 6,
      placeholder: "+31 6 1234 5678",
    },
    {
      id: "4",
      databaseId: 4,
      type: "TEXTAREA",
      label: "How can we help?",
      isRequired: true,
      layoutGridColumnSpan: 12,
      placeholder: "Tell us about your sector and goals",
    },
  ],
};

export function Default() {
  return <SectorContact slug="medical" headingLine1="Get in" headingHighlight="touch" form={form} />;
}
