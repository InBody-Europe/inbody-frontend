// Gravity Forms types used by fetch, render, and submit.
export type GravityFormChoice = {
  text: string;
  value: string;
};

export type GravityFieldType =
  | "TEXT"
  | "NAME"
  | "EMAIL"
  | "PHONE"
  | "SELECT"
  | "TEXTAREA"
  | "CONSENT"
  | string;

export type GravityFormNameInputs = {
  firstPlaceholder: string;
  lastPlaceholder: string;
};

export type GravityFormField = {
  id: string;
  databaseId: number;
  type: GravityFieldType;
  label: string;
  isRequired: boolean;
  layoutGridColumnSpan: number;
  placeholder?: string;
  nameInputs?: GravityFormNameInputs;
  choices?: GravityFormChoice[];
  checkboxLabel?: string;
};

export type GravityFormData = {
  databaseId: number;
  title: string;
  submitButtonText: string;
  fields: GravityFormField[];
};

export type GravityFieldValueInput = {
  id: number;
  value?: string;
  emailValues?: { value: string; confirmationValue?: string };
  nameValues?: {
    first?: string;
    last?: string;
    middle?: string;
    prefix?: string;
    suffix?: string;
  };
};

export type GravityFormConfirmation = {
  type: string | null;
  message: string | null;
  url: string | null;
};

export type GravityFormFieldError = {
  id: number;
  message: string;
};

export type GravityFormSubmitResult = {
  confirmation: GravityFormConfirmation | null;
  errors: GravityFormFieldError[] | null;
};

export type GravityFormValues = Record<
  number,
  string | boolean | { first: string; last: string }
>;
