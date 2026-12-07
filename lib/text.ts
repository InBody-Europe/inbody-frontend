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

export type TextBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

/**
 * Parse CMS multi-block text into paragraphs and dash bullet lists.
 * Same blank-line splitting as splitParagraphs; a block is a list only when
 * every non-empty line starts with "- ".
 */
export function parseTextBlocks(value: string | null | undefined): TextBlock[] {
  if (!value) return [];

  const cleaned = stripInvisibleChars(decodeHtmlEntities(value))
    .replace(/\u00A0/g, " ")
    .trim();
  if (!cleaned) return [];

  return cleaned
    .split(/(?:\r?\n)[ \t]*(?:\r?\n)+/)
    .map((block) => {
      const lines = block
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length === 0) return null;

      if (lines.every((line) => line.startsWith("- "))) {
        return {
          type: "ul" as const,
          items: lines.map((line) => cleanText(line.slice(2))),
        };
      }

      return {
        type: "p" as const,
        text: lines
          .join(" ")
          .replace(/\s+/g, " ")
          .trim(),
      };
    })
    .filter((block): block is TextBlock => Boolean(block));
}

/** Legacy string[] paragraphs → paragraph blocks (no list detection). */
export function paragraphsToBlocks(paragraphs: string[]): TextBlock[] {
  return paragraphs
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => ({ type: "p" as const, text }));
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

const HEADING_NO_SPACE_BEFORE = /^[.,!?:;]/;

/** Space between heading parts — omit before punctuation (e.g. "data" + "." → "data."). */
export function headingPartGap(nextPart: string | null | undefined): string {
  if (!nextPart) return "";
  return HEADING_NO_SPACE_BEFORE.test(nextPart) ? "" : " ";
}

/** Join non-empty heading parts (for aria-labels). */
export function joinHeadingParts(parts: HeadingParts): string {
  const chunks = [parts.start, parts.highlight, parts.end].filter(
    (part): part is string => Boolean(part),
  );
  if (chunks.length === 0) return "";

  return chunks.reduce((joined, part, index) => {
    if (index === 0) return part;
    return `${joined}${headingPartGap(part)}${part}`;
  }, "");
}
