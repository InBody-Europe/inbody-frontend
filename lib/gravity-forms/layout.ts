// Helper for Gravity Forms 12-column layout spans.
import type { GravityFormField } from "@/lib/gravity-forms/types";

export function fieldColumnSpan(
  field: Pick<GravityFormField, "layoutGridColumnSpan">,
): number {
  const span = field.layoutGridColumnSpan;
  if (!Number.isFinite(span) || span <= 0) return 12;
  return Math.min(12, Math.round(span));
}
