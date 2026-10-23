import { ContactFormBlock } from "../../components/ContactFormBlock";
import type { GravityFormData } from "../../lib/gravity-forms";

const form: GravityFormData = {
  databaseId: 1,
  title: "Contact us",
  submitButtonText: "Send message",
  fields: [
    { id: "1", databaseId: 1, type: "NAME", label: "Name", isRequired: true, layoutGridColumnSpan: 12 },
    { id: "2", databaseId: 2, type: "EMAIL", label: "Email", isRequired: true, layoutGridColumnSpan: 12, placeholder: "you@company.com" },
    { id: "3", databaseId: 3, type: "TEXTAREA", label: "Message", isRequired: false, layoutGridColumnSpan: 12, placeholder: "How can we help?" },
  ],
};

export function Default() {
  return (
    <ContactFormBlock
      headingLine1="Ready to talk"
      headingHighlight="body composition?"
      description={["Reach out and a specialist will get back to you within one business day."]}
      supportLink={{ url: "/support", title: "Visit the support center" }}
      form={form}
    />
  );
}

export function NoSupportLink() {
  return (
    <ContactFormBlock
      headingLine1="Ready to talk"
      headingHighlight="body composition?"
      description={[]}
      supportLink={null}
      form={form}
    />
  );
}
