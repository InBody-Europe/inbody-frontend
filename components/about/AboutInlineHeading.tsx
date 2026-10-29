import type { ElementType } from "react";
import type { HeadingParts } from "@/lib/text";
import { joinHeadingParts } from "@/lib/text";

type AboutInlineHeadingProps = {
  parts: HeadingParts;
  id?: string;
  className?: string;
  as?: ElementType;
  /** Put highlight on its own line (hero / CEO). */
  stackedHighlight?: boolean;
};

/** 3-part heading: start (light) + highlight (bold primary) + end (light). */
export function AboutInlineHeading({
  parts,
  id,
  className,
  as: Comp = "h2",
  stackedHighlight = false,
}: AboutInlineHeadingProps) {
  const { start, highlight, end } = parts;
  if (!start && !highlight && !end) return null;

  const label = joinHeadingParts(parts);

  if (stackedHighlight) {
    return (
      <Comp id={id} className={className} aria-label={label || undefined}>
        {start ? <span className="block !font-[300] text-ink">{start}</span> : null}
        {highlight ? (
          <span className="mt-1 block font-[700] text-primary sm:mt-1.5">
            {highlight}
          </span>
        ) : null}
        {end ? <span className="mt-1 block !font-[300] text-ink sm:mt-1.5">{end}</span> : null}
      </Comp>
    );
  }

  return (
    <Comp id={id} className={className} aria-label={label || undefined}>
      {start ? <span className="!font-[300] text-ink">{start}</span> : null}
      {highlight ? (
        <span className="font-[700] text-primary">
          {start ? " " : null}
          {highlight}
        </span>
      ) : null}
      {end ? (
        <span className="!font-[300] text-ink">
          {start || highlight ? " " : null}
          {end}
        </span>
      ) : null}
    </Comp>
  );
}
