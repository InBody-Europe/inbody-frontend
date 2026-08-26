// submitGfForm mutation (AxeWP WPGraphQL for Gravity Forms).
import { fetchGraphQL } from "@/lib/graphql/client";
import type {
  GravityFieldValueInput,
  GravityFormSubmitResult,
} from "@/lib/gravity-forms/types";

const SUBMIT_GF_FORM_MUTATION = /* GraphQL */ `
  mutation SubmitGfForm($formId: ID!, $fieldValues: [FormFieldValuesInput]!) {
    submitGfForm(input: { id: $formId, fieldValues: $fieldValues }) {
      confirmation {
        type
        message
        url
      }
      errors {
        id
        message
      }
    }
  }
`;

type SubmitGfFormResponse = {
  submitGfForm: {
    confirmation: {
      type: string | null;
      message: string | null;
      url: string | null;
    } | null;
    errors: Array<{ id: number | string; message: string } | null> | null;
  } | null;
};

export async function submitGravityForm(options: {
  formId: number;
  fieldValues: GravityFieldValueInput[];
}): Promise<GravityFormSubmitResult> {
  const data = await fetchGraphQL<SubmitGfFormResponse>(SUBMIT_GF_FORM_MUTATION, {
    formId: String(options.formId),
    fieldValues: options.fieldValues,
  });

  const payload = data.submitGfForm;
  if (!payload) {
    return {
      confirmation: null,
      errors: [{ id: 0, message: "Form submission failed. Please try again." }],
    };
  }

  return {
    confirmation: payload.confirmation
      ? {
          type: payload.confirmation.type,
          message: payload.confirmation.message,
          url: payload.confirmation.url,
        }
      : null,
    errors:
      payload.errors
        ?.filter((error): error is NonNullable<typeof error> => Boolean(error))
        .map((error) => ({
          id: typeof error.id === "string" ? Number(error.id) : error.id,
          message: error.message,
        })) ?? null,
  };
}
