import { GravityForm } from "../../components/gravity-forms/GravityForm";
import type { GravityFormData } from "../../lib/gravity-forms";

const contactForm: GravityFormData = {
  databaseId: 1,
  title: "Contact us",
  submitButtonText: "Send message",
  fields: [
    { id: "1", databaseId: 1, type: "NAME", label: "Name", isRequired: true, layoutGridColumnSpan: 12 },
    { id: "2", databaseId: 2, type: "EMAIL", label: "Email", isRequired: true, layoutGridColumnSpan: 6, placeholder: "you@company.com" },
    { id: "3", databaseId: 3, type: "PHONE", label: "Phone", isRequired: false, layoutGridColumnSpan: 6 },
    {
      id: "4",
      databaseId: 4,
      type: "SELECT",
      label: "I'm interested in",
      isRequired: true,
      layoutGridColumnSpan: 12,
      placeholder: "Select…",
      choices: [
        { text: "Body composition analyzers", value: "analyzers" },
        { text: "Blood pressure monitors", value: "bp" },
        { text: "Software & integrations", value: "software" },
      ],
    },
    { id: "5", databaseId: 5, type: "TEXTAREA", label: "Message", isRequired: false, layoutGridColumnSpan: 12, placeholder: "How can we help?" },
    { id: "6", databaseId: 6, type: "CONSENT", label: "Consent", checkboxLabel: "I agree to be contacted by InBody.", isRequired: true, layoutGridColumnSpan: 12 },
  ],
};

export function Default() {
  return <GravityForm form={contactForm} />;
}

export function Minimal() {
  return (
    <GravityForm
      form={{
        databaseId: 2,
        title: "Newsletter",
        submitButtonText: "Subscribe",
        fields: [
          { id: "1", databaseId: 1, type: "EMAIL", label: "Email", isRequired: true, layoutGridColumnSpan: 12, placeholder: "you@company.com" },
        ],
      }}
    />
  );
}
