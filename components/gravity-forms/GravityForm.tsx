"use client";

// Renders a Gravity Form by field type and submits via /api/gravity-forms/submit.
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  buildFieldValues,
  buildInitialValues,
  fieldColumnSpan,
  validateGravityForm,
  type GravityFormData,
  type GravityFormField,
  type GravityFormSubmitResult,
  type GravityFormValues,
} from "@/lib/gravity-forms";

const fieldLabelClass =
  "mb-1.5 block text-[20px] font-[300] leading-[150%] text-[#474745]";

const fieldControlClass =
  "w-full rounded-[5px] border border-[#D1D2D4] bg-white px-3 py-2.5 text-body text-ink outline-none transition-[border-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] placeholder:text-ink-muted focus:border-primary";

const fieldSelectClass = [
  fieldControlClass,
  "gf-select appearance-none pr-10",
].join(" ");

type GravityFormProps = {
  form: GravityFormData;
  onSuccess?: (result: GravityFormSubmitResult) => void;
  className?: string;
};

function FieldLabel({
  htmlFor,
  label,
  required,
}: {
  htmlFor: string;
  label: string;
  required: boolean;
}) {
  if (!label) return null;
  return (
    <label htmlFor={htmlFor} className={fieldLabelClass}>
      {label}
      {required ? (
        <span className="text-primary" aria-hidden>
          *
        </span>
      ) : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-body text-primary" role="alert">
      {message}
    </p>
  );
}

function GravityField({
  field,
  values,
  error,
  disabled,
  onChange,
}: {
  field: GravityFormField;
  values: GravityFormValues;
  error?: string;
  disabled: boolean;
  onChange: (databaseId: number, value: GravityFormValues[number]) => void;
}) {
  const baseId = useId();
  const controlId = `${baseId}-${field.databaseId}`;
  const errorId = `${controlId}-error`;
  const value = values[field.databaseId];
  const describedBy = error ? errorId : undefined;

  switch (field.type) {
    case "NAME": {
      const name =
        value && typeof value === "object" && "first" in value
          ? value
          : { first: "", last: "" };

      return (
        <fieldset className="min-w-0">
          <legend className={fieldLabelClass}>
            {field.label || "Name"}
            {field.isRequired ? (
              <span className="text-primary" aria-hidden>
                *
              </span>
            ) : null}
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor={`${controlId}-first`} className="sr-only">
                First
              </label>
              <input
                id={`${controlId}-first`}
                type="text"
                name={`input_${field.databaseId}_3`}
                autoComplete="given-name"
                placeholder={field.nameInputs?.firstPlaceholder || "First"}
                disabled={disabled}
                value={name.first}
                aria-invalid={Boolean(error)}
                aria-describedby={describedBy}
                className={fieldControlClass}
                onChange={(event) =>
                  onChange(field.databaseId, {
                    first: event.target.value,
                    last: name.last,
                  })
                }
              />
            </div>
            <div>
              <label htmlFor={`${controlId}-last`} className="sr-only">
                Last
              </label>
              <input
                id={`${controlId}-last`}
                type="text"
                name={`input_${field.databaseId}_6`}
                autoComplete="family-name"
                placeholder={field.nameInputs?.lastPlaceholder || "Last"}
                disabled={disabled}
                value={name.last}
                aria-invalid={Boolean(error)}
                aria-describedby={describedBy}
                className={fieldControlClass}
                onChange={(event) =>
                  onChange(field.databaseId, {
                    first: name.first,
                    last: event.target.value,
                  })
                }
              />
            </div>
          </div>
          <FieldError id={errorId} message={error} />
        </fieldset>
      );
    }
    case "EMAIL":
      return (
        <div className="min-w-0">
          <FieldLabel
            htmlFor={controlId}
            label={field.label}
            required={field.isRequired}
          />
          <input
            id={controlId}
            type="email"
            name={`input_${field.databaseId}`}
            autoComplete="email"
            placeholder={field.placeholder}
            disabled={disabled}
            value={typeof value === "string" ? value : ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={fieldControlClass}
            onChange={(event) => onChange(field.databaseId, event.target.value)}
          />
          <FieldError id={errorId} message={error} />
        </div>
      );
    case "PHONE":
      return (
        <div className="min-w-0">
          <FieldLabel
            htmlFor={controlId}
            label={field.label}
            required={field.isRequired}
          />
          <input
            id={controlId}
            type="tel"
            name={`input_${field.databaseId}`}
            autoComplete="tel"
            placeholder={field.placeholder}
            disabled={disabled}
            value={typeof value === "string" ? value : ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={fieldControlClass}
            onChange={(event) => onChange(field.databaseId, event.target.value)}
          />
          <FieldError id={errorId} message={error} />
        </div>
      );
    case "SELECT":
      return (
        <div className="min-w-0">
          <FieldLabel
            htmlFor={controlId}
            label={field.label}
            required={field.isRequired}
          />
          <select
            id={controlId}
            name={`input_${field.databaseId}`}
            disabled={disabled}
            value={typeof value === "string" ? value : ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={fieldSelectClass}
            onChange={(event) => onChange(field.databaseId, event.target.value)}
          >
            <option value="">{field.placeholder || "Select…"}</option>
            {(field.choices ?? []).map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.text}
              </option>
            ))}
          </select>
          <FieldError id={errorId} message={error} />
        </div>
      );
    case "TEXTAREA":
      return (
        <div className="min-w-0">
          <FieldLabel
            htmlFor={controlId}
            label={field.label}
            required={field.isRequired}
          />
          <textarea
            id={controlId}
            name={`input_${field.databaseId}`}
            rows={4}
            placeholder={field.placeholder}
            disabled={disabled}
            value={typeof value === "string" ? value : ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={`${fieldControlClass} min-h-[7rem] resize-y`}
            onChange={(event) => onChange(field.databaseId, event.target.value)}
          />
          <FieldError id={errorId} message={error} />
        </div>
      );
    case "CONSENT":
      return (
        <div className="min-w-0">
          <label className="flex cursor-pointer items-center gap-3 text-[20px] font-[300] leading-[150%] text-[#474745]">
            <input
              id={controlId}
              type="checkbox"
              name={`input_${field.databaseId}`}
              disabled={disabled}
              checked={value === true}
              aria-invalid={Boolean(error)}
              aria-describedby={describedBy}
              className="gf-checkbox size-5 shrink-0 appearance-none rounded-[5px] border border-[#D1D2D4] bg-white checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onChange={(event) =>
                onChange(field.databaseId, event.target.checked)
              }
            />
            <span>
              {field.checkboxLabel || field.label}
              {field.isRequired ? (
                <span className="text-primary" aria-hidden>
                  *
                </span>
              ) : null}
            </span>
          </label>
          <FieldError id={errorId} message={error} />
        </div>
      );
    case "TEXT":
    default:
      return (
        <div className="min-w-0">
          <FieldLabel
            htmlFor={controlId}
            label={field.label}
            required={field.isRequired}
          />
          <input
            id={controlId}
            type="text"
            name={`input_${field.databaseId}`}
            placeholder={field.placeholder}
            disabled={disabled}
            value={typeof value === "string" ? value : ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={fieldControlClass}
            onChange={(event) => onChange(field.databaseId, event.target.value)}
          />
          <FieldError id={errorId} message={error} />
        </div>
      );
  }
}

export function GravityForm({ form, onSuccess, className }: GravityFormProps) {
  const [values, setValues] = useState<GravityFormValues>(() =>
    buildInitialValues(form.fields),
  );
  const [clientErrors, setClientErrors] = useState<Record<number, string>>({});
  const [serverErrors, setServerErrors] = useState<Record<number, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmationHtml, setConfirmationHtml] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fieldErrors = { ...clientErrors, ...serverErrors };
  const showRequiredLegend = form.fields.some((field) => field.isRequired);

  function setFieldValue(
    databaseId: number,
    value: GravityFormValues[number],
  ) {
    setValues((current) => ({ ...current, [databaseId]: value }));
    setClientErrors((current) => {
      if (!current[databaseId]) return current;
      const next = { ...current };
      delete next[databaseId];
      return next;
    });
    setServerErrors((current) => {
      if (!current[databaseId]) return current;
      const next = { ...current };
      delete next[databaseId];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextClientErrors = validateGravityForm(form.fields, values);
    setClientErrors(nextClientErrors);
    setServerErrors({});
    if (Object.keys(nextClientErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/gravity-forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId: form.databaseId,
          fieldValues: buildFieldValues(form.fields, values),
        }),
      });
      const result = (await response.json()) as GravityFormSubmitResult;

      if (result.errors?.length) {
        const mapped: Record<number, string> = {};
        let unscoped: string | null = null;
        for (const error of result.errors) {
          if (error.id) mapped[error.id] = error.message;
          else unscoped ??= error.message;
        }
        setServerErrors(mapped);
        if (unscoped) setFormError(unscoped);
        else if (!Object.keys(mapped).length) {
          setFormError(result.errors[0]?.message ?? "Submission failed.");
        }
        return;
      }

      const confirmation = result.confirmation;
      if (!confirmation) {
        setFormError("Submission failed. Please try again.");
        return;
      }

      onSuccess?.(result);

      const redirectUrl = confirmation.url?.trim();
      if (
        redirectUrl &&
        (confirmation.type?.toUpperCase() === "REDIRECT" || !confirmation.message)
      ) {
        window.location.assign(redirectUrl);
        return;
      }

      if (confirmation.message) {
        setConfirmationHtml(confirmation.message);
        return;
      }

      if (redirectUrl) {
        window.location.assign(redirectUrl);
        return;
      }

      setConfirmationHtml("<p>Thank you. Your message has been sent.</p>");
    } catch (error) {
      console.error("Gravity Form submission failed:", error);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmationHtml) {
    return (
      <div
        className={["gravity-form-confirmation text-body text-ink", className]
          .filter(Boolean)
          .join(" ")}
        dangerouslySetInnerHTML={{ __html: confirmationHtml }}
      />
    );
  }

  return (
    <form
      className={["flex flex-col gap-4", className].filter(Boolean).join(" ")}
      noValidate
      onSubmit={handleSubmit}
    >
      {showRequiredLegend ? (
        <p className="text-[14px] italic leading-[150%] text-ink-muted">
          <span className="text-primary" aria-hidden>
            *
          </span>{" "}
          indicates required field
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-x-4 sm:gap-y-4">
        {form.fields.map((field) => (
          <div
            key={field.id}
            className="min-w-0"
            style={{ gridColumn: `span ${fieldColumnSpan(field)}` }}
          >
            <GravityField
              field={field}
              values={values}
              error={fieldErrors[field.databaseId]}
              disabled={submitting}
              onChange={setFieldValue}
            />
          </div>
        ))}
      </div>

      {formError ? (
        <p className="text-body text-primary" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Sending…" : form.submitButtonText}
        </Button>
      </div>
    </form>
  );
}
