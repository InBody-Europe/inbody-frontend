import type { ElementType } from "react";
import type { HeadingParts } from "@/lib/text";
import { headingPartGap, joinHeadingParts } from "@/lib/text";

type AboutInlineHeadingProps = {
  parts: HeadingParts;
  id?: string;
  className?: string;
  as?: ElementType;
  /** Put highlight on its own line (hero / CEO). */
  stackedHighlight?: boolean;
  /** White text for dark heroes (Sector Overview). Default: brand primary + ink. */
  tone?: "default" | "white";
};

/** 3-part heading: start (light) + highlight (bold primary) + end (light). */
export function AboutInlineHeading({
  parts,
  id,
  className,
  as: Comp = "h2",
  stackedHighlight = false,
  tone = "default",
}: AboutInlineHeadingProps) {
  const { start, highlight, end } = parts;
  if (!start && !highlight && !end) return null;

  const label = joinHeadingParts(parts);
  const lightClass = tone === "white" ? "!font-[300] text-white" : "!font-[300] text-ink";
  const highlightClass =
    tone === "white" ? "!font-[700] text-white" : "!font-[700] text-primary";

  if (stackedHighlight) {
    return (
      <Comp id={id} className={className} aria-label={label || undefined}>
        {start ? <span className={`block ${lightClass}`}>{start}</span> : null}
        {highlight ? (
          <span className={`mt-1 block sm:mt-1.5 ${highlightClass}`}>
            {highlight}
          </span>
        ) : null}
        {end ? (
          <span className={`mt-1 block sm:mt-1.5 ${lightClass}`}>{end}</span>
        ) : null}
      </Comp>
    );
  }

  return (
    <Comp id={id} className={className} aria-label={label || undefined}>
      {start ? <span className={lightClass}>{start}</span> : null}
      {highlight ? (
        <span className={highlightClass}>
          {start ? headingPartGap(highlight) : null}
          {highlight}
        </span>
      ) : null}
      {end ? (
        <span className={lightClass}>
          {start || highlight ? headingPartGap(end) : null}
          {end}
        </span>
      ) : null}
    </Comp>
  );
}
