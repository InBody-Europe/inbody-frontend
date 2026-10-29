import type { CSSProperties, ReactNode } from "react";

/** Normal-weight word space between inline heading spans of different weights. */
export function HeadingWordSpace() {
  return (
    <span className="font-normal" aria-hidden="true">
      {" "}
    </span>
  );
}

type HeadingHighlightProps = {
  children: ReactNode;
  className?: string;
};

/** Bold inline highlight with a preceding normal-weight word space. */
export function HeadingHighlight({ children, className }: HeadingHighlightProps) {
  if (children == null || children === "") return null;

  return (
    <span className={className}>
      <HeadingWordSpace />
      {children}
    </span>
  );
}

export type SplitHeadingParts = {
  line1Lead: string;
  line1Bridge: string | null;
  highlightBridge: string | null;
  highlightMid: string;
  highlightTail: string | null;
};

/** Avoid orphan words at the line1/highlight boundary and at the highlight tail. */
export function splitHeadingWrap(line1: string, highlight: string | null): SplitHeadingParts {
  if (!highlight?.trim()) {
    return {
      line1Lead: line1,
      line1Bridge: null,
      highlightBridge: null,
      highlightMid: "",
      highlightTail: null,
    };
  }

  let line1Lead = line1;
  let line1Bridge: string | null = null;
  let highlightBridge: string | null = null;
  let remainder = highlight.trim();

  if (line1) {
    const lineMatch = line1.match(/^(.*\s)(\S+)$/);
    const highlightMatch = remainder.match(/^(\S+)(?:\s+(.*))?$/);
    if (lineMatch && highlightMatch) {
      line1Lead = lineMatch[1];
      line1Bridge = lineMatch[2];
      highlightBridge = highlightMatch[1];
      remainder = highlightMatch[2]?.trim() ?? "";
    }
  } else {
    const highlightMatch = remainder.match(/^(\S+)(?:\s+(.*))?$/);
    if (highlightMatch) {
      highlightBridge = highlightMatch[1];
      remainder = highlightMatch[2]?.trim() ?? "";
    }
  }

  let highlightMid = "";
  let highlightTail: string | null = null;

  if (remainder) {
    const words = remainder.split(/\s+/).filter(Boolean);
    if (words.length >= 3) {
      highlightTail = words.slice(-2).join(" ");
      highlightMid = words.slice(0, -2).join(" ");
    } else if (words.length === 2) {
      highlightTail = words.join(" ");
    } else {
      highlightMid = words[0] ?? "";
    }
  }

  return {
    line1Lead,
    line1Bridge,
    highlightBridge,
    highlightMid,
    highlightTail,
  };
}

type SplitHeadingFlowProps = {
  line1: string;
  highlight: string | null;
  lineClassName: string;
  highlightClassName: string;
  highlightStyle?: CSSProperties;
  lineWrapperClassName?: string;
  highlightWrapperClassName?: string;
};

/** Inline heading with nowrap groups to reduce awkward line breaks. */
export function SplitHeadingFlow({
  line1,
  highlight,
  lineClassName,
  highlightClassName,
  highlightStyle,
  lineWrapperClassName,
  highlightWrapperClassName,
}: SplitHeadingFlowProps) {
  const parts = splitHeadingWrap(line1, highlight);
  const hasBridge = Boolean(parts.line1Bridge && parts.highlightBridge);
  const hasHighlightTail = Boolean(parts.highlightMid || parts.highlightTail);

  return (
    <>
      {parts.line1Lead ? (
        <span className={[lineWrapperClassName, lineClassName].filter(Boolean).join(" ")}>
          {parts.line1Lead}
        </span>
      ) : null}

      {hasBridge ? (
        <span className={["whitespace-nowrap", lineWrapperClassName].filter(Boolean).join(" ")}>
          <span className={lineClassName}>{parts.line1Bridge} </span>
          <span className={highlightClassName} style={highlightStyle}>
            {parts.highlightBridge}
          </span>
        </span>
      ) : null}

      {!hasBridge && parts.highlightBridge ? (
        <span
          className={[highlightWrapperClassName, highlightClassName].filter(Boolean).join(" ")}
          style={highlightStyle}
        >
          <HeadingWordSpace />
          {parts.highlightBridge}
        </span>
      ) : null}

      {hasHighlightTail ? (
        <span
          className={[highlightWrapperClassName, highlightClassName].filter(Boolean).join(" ")}
          style={highlightStyle}
        >
          {" "}
          {parts.highlightMid ? `${parts.highlightMid} ` : null}
          {parts.highlightTail ? (
            <span className="whitespace-nowrap">{parts.highlightTail}</span>
          ) : null}
        </span>
      ) : null}
    </>
  );
}
