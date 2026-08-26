// Build / validate Gravity Form values for GraphQL submit.
import type {
  GravityFieldValueInput,
  GravityFormField,
  GravityFormValues,
} from "@/lib/gravity-forms/types";

function emptyValueForField(
  field: GravityFormField,
): string | boolean | { first: string; last: string } {
  if (field.type === "NAME") return { first: "", last: "" };
  if (field.type === "CONSENT") return false;
  return "";
}

export function buildInitialValues(
  fields: GravityFormField[],
): GravityFormValues {
  const values: GravityFormValues = {};
  for (const field of fields) {
    values[field.databaseId] = emptyValueForField(field);
  }
  return values;
}

export function validateGravityForm(
  fields: GravityFormField[],
  values: GravityFormValues,
): Record<number, string> {
  const errors: Record<number, string> = {};

  for (const field of fields) {
    if (!field.isRequired) continue;

    const value = values[field.databaseId];

    if (field.type === "NAME") {
      const name =
        value && typeof value === "object" && "first" in value
          ? value
          : { first: "", last: "" };
      if (!name.first.trim() || !name.last.trim()) {
        errors[field.databaseId] =
          "This field is required. Please complete First and Last.";
      }
      continue;
    }

    if (field.type === "CONSENT") {
      if (value !== true) {
        errors[field.databaseId] = "This field is required.";
      }
      continue;
    }

    if (typeof value !== "string" || !value.trim()) {
      errors[field.databaseId] = "This field is required.";
    }
  }

  return errors;
}

export function buildFieldValues(
  fields: GravityFormField[],
  values: GravityFormValues,
): GravityFieldValueInput[] {
  const fieldValues: GravityFieldValueInput[] = [];

  for (const field of fields) {
    const raw = values[field.databaseId];
    const id = field.databaseId;

    switch (field.type) {
      case "NAME": {
        const name =
          raw && typeof raw === "object" && "first" in raw
            ? raw
            : { first: "", last: "" };
        fieldValues.push({
          id,
          nameValues: {
            first: name.first.trim(),
            last: name.last.trim(),
          },
        });
        break;
      }
      case "EMAIL": {
        const email = typeof raw === "string" ? raw.trim() : "";
        fieldValues.push({
          id,
          emailValues: { value: email },
        });
        break;
      }
      case "CONSENT": {
        if (raw === true) {
          fieldValues.push({ id, value: "1" });
        }
        break;
      }
      default: {
        const value = typeof raw === "string" ? raw.trim() : "";
        fieldValues.push({ id, value });
        break;
      }
    }
  }

  return fieldValues;
}
