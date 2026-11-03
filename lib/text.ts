import { decodeHtmlEntities } from "@/lib/gravity-forms";

const INVISIBLE_CHARS = /[\u200B\u200C\u200D\uFEFF]/g;

/** Strip zero-width / BOM characters from CMS text. */
export function stripInvisibleChars(value: string): string {
  return value.replace(INVISIBLE_CHARS, "");
}

/**
 * Decode HTML entities and strip invisible chars.
 * Use for titles, labels, headings, and single-line copy.
 */
export function cleanText(value: string): string {
  return stripInvisibleChars(decodeHtmlEntities(value)).trim();
}

/**
 * Clean CMS multi-paragraph text: strip invisible chars, decode entities,
 * split on blank lines (including blank lines that contain only spaces),
 * collapse soft wraps inside each paragraph.
 */
export function splitParagraphs(value: string | null | undefined): string[] {
  if (!value) return [];

  const cleaned = stripInvisibleChars(decodeHtmlEntities(value))
    .replace(/\u00A0/g, " ")
    .trim();
  if (!cleaned) return [];

  return cleaned
    .split(/(?:\r?\n)[ \t]*(?:\r?\n)+/)
    .map((block) =>
      block
        .replace(/\r\n|\n|\r/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

/**
 * One item per line (bullet lists from CMS). Split on newlines, trim,
 * decode entities, drop empties.
 */
export function splitLines(value: string | null | undefined): string[] {
  if (!value) return [];

  return value
    .split(/\r?\n/)
    .map((line) => cleanText(line))
    .filter(Boolean);
}

export type HeadingParts = {
  start: string | null;
  highlight: string | null;
  end: string | null;
};

/** Trim each part; empty strings become null. */
export function mapHeadingParts(
  start: string | null | undefined,
  highlight: string | null | undefined,
  end: string | null | undefined,
): HeadingParts {
  const clean = (value: string | null | undefined) => {
    if (!value?.trim()) return null;
    return cleanText(value);
  };

  return {
    start: clean(start),
    highlight: clean(highlight),
    end: clean(end),
  };
}

/** Join non-empty heading parts with a single space (for aria-labels). */
export function joinHeadingParts(parts: HeadingParts): string {
  return [parts.start, parts.highlight, parts.end].filter(Boolean).join(" ");
}
