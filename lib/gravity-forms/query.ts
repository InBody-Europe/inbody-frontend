import { fetchGraphQL } from "@/lib/graphql/client";
import { decodeHtmlEntities } from "@/lib/gravity-forms/decode";
import type {
  GravityFormChoice,
  GravityFormData,
  GravityFormField,
} from "@/lib/gravity-forms/types";

// Fetch a Gravity Form by database ID. Form id arg on this WP install is ID! (not Int!).
const GET_GRAVITY_FORM_QUERY = /* GraphQL */ `
  query GetGravityForm($formId: ID!) {
    gfForm(id: $formId, idType: DATABASE_ID) {
      databaseId
      title
      submitButton {
        text
      }
      formFields {
        nodes {
          id
          databaseId
          type
          layoutGridColumnSpan
          ... on TextField {
            label
            isRequired
            placeholder
          }
          ... on NameField {
            label
            isRequired
            inputs {
              key
              label
              placeholder
            }
          }
          ... on EmailField {
            label
            isRequired
            placeholder
          }
          ... on PhoneField {
            label
            isRequired
            placeholder
          }
          ... on SelectField {
            label
            isRequired
            placeholder
            choices {
              text
              value
            }
          }
          ... on TextAreaField {
            label
            isRequired
            placeholder
          }
          ... on ConsentField {
            label
            isRequired
            checkboxLabel
          }
        }
      }
    }
  }
`;

type GfFormNode = {
  id: string;
  databaseId: number;
  type: string;
  layoutGridColumnSpan?: number | null;
  label?: string | null;
  isRequired?: boolean | null;
  placeholder?: string | null;
  inputs?: Array<{
    key: string | null;
    label: string | null;
    placeholder: string | null;
  } | null> | null;
  choices?: Array<{ text: string | null; value: string | null } | null> | null;
  checkboxLabel?: string | null;
};

type GetGravityFormResponse = {
  gfForm: {
    databaseId: number;
    title: string | null;
    submitButton: { text: string | null } | null;
    formFields: { nodes: Array<GfFormNode | null> | null } | null;
  } | null;
};

function normalizeChoices(
  choices: GfFormNode["choices"],
): GravityFormChoice[] | undefined {
  if (!choices?.length) return undefined;

  return choices
    .filter((choice): choice is NonNullable<typeof choice> => Boolean(choice))
    .map((choice) => ({
      text: decodeHtmlEntities(choice.text?.trim() || choice.value?.trim() || ""),
      value: decodeHtmlEntities(choice.value?.trim() || choice.text?.trim() || ""),
    }))
    .filter((choice) => choice.value);
}

function nameInputPlaceholder(
  inputs: GfFormNode["inputs"],
  key: "first" | "last",
  fallback: string,
): string {
  const match = inputs?.find((input) => input?.key === key);
  const fromApi = decodeHtmlEntities(match?.placeholder?.trim() || "");
  if (fromApi) return fromApi;
  const fromLabel = decodeHtmlEntities(match?.label?.trim() || "");
  return fromLabel || fallback;
}

function normalizeField(node: GfFormNode): GravityFormField | null {
  if (!node.databaseId || !node.type) return null;

  const type = node.type.toUpperCase();

  const span = node.layoutGridColumnSpan;
  const layoutGridColumnSpan =
    typeof span === "number" && span > 0 ? Math.min(12, Math.round(span)) : 12;

  const placeholder = decodeHtmlEntities(node.placeholder?.trim() || "");

  return {
    id: node.id,
    databaseId: node.databaseId,
    type,
    label: decodeHtmlEntities(node.label?.trim() || ""),
    isRequired: Boolean(node.isRequired),
    layoutGridColumnSpan,
    placeholder: placeholder || undefined,
    nameInputs:
      type === "NAME"
        ? {
            firstPlaceholder: nameInputPlaceholder(node.inputs, "first", "First"),
            lastPlaceholder: nameInputPlaceholder(node.inputs, "last", "Last"),
          }
        : undefined,
    choices: type === "SELECT" ? normalizeChoices(node.choices) : undefined,
    checkboxLabel:
      type === "CONSENT"
        ? decodeHtmlEntities(node.checkboxLabel?.trim() || "")
        : undefined,
  };
}

export async function getGravityForm(
  formId: number,
): Promise<GravityFormData | null> {
  try {
    const data = await fetchGraphQL<GetGravityFormResponse>(
      GET_GRAVITY_FORM_QUERY,
      { formId: String(formId) },
    );

    const form = data.gfForm;
    if (!form?.databaseId) return null;

    const fields = (form.formFields?.nodes ?? [])
      .filter((node): node is GfFormNode => Boolean(node?.databaseId))
      .map(normalizeField)
      .filter((field): field is GravityFormField => field !== null);

    const buttonText = form.submitButton?.text?.trim();
    const submitButtonText = decodeHtmlEntities(buttonText || "Submit");

    return {
      databaseId: form.databaseId,
      title: decodeHtmlEntities(form.title?.trim() || "Form"),
      submitButtonText,
      fields,
    };
  } catch (error) {
    console.error(`Failed to load Gravity Form ${formId}:`, error);
    return null;
  }
}
