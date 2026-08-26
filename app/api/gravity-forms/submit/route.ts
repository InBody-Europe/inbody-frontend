import { NextResponse } from "next/server";
import {
  submitGravityForm,
  type GravityFieldValueInput,
} from "@/lib/gravity-forms";

type SubmitBody = {
  formId?: number;
  fieldValues?: GravityFieldValueInput[];
};

// Browser → Next → WP GraphQL (avoids CORS to WordPress).
export async function POST(request: Request) {
  let body: SubmitBody;
  try {
    body = (await request.json()) as SubmitBody;
  } catch {
    return NextResponse.json(
      { confirmation: null, errors: [{ id: 0, message: "Invalid request." }] },
      { status: 400 },
    );
  }

  const formId = body.formId;
  const fieldValues = body.fieldValues;

  if (
    typeof formId !== "number" ||
    !Number.isFinite(formId) ||
    !Array.isArray(fieldValues)
  ) {
    return NextResponse.json(
      {
        confirmation: null,
        errors: [{ id: 0, message: "Missing formId or fieldValues." }],
      },
      { status: 400 },
    );
  }

  try {
    const result = await submitGravityForm({ formId, fieldValues });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Gravity Form API submit failed:", error);
    return NextResponse.json(
      {
        confirmation: null,
        errors: [
          { id: 0, message: "Something went wrong. Please try again." },
        ],
      },
      { status: 502 },
    );
  }
}
