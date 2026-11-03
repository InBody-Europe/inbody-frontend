"use client";

export type Hotspot = {
  label: string;
  value: string;
  positionX: number;
  positionY: number;
  whiteText: boolean;
};

export type HotspotLabelSide = "default" | "auto" | "left" | "right" | "below";

type HotspotMarkerProps = {
  hotspot: Hotspot;
  active: boolean;
  accentColor: string;
  onEnter: () => void;
  onLeave: () => void;
  /**
   * Callout placement relative to the dot.
   * - `default`: sector behaviour (left / right / below by 38–62% bands)
   * - `auto`: left when positionX < 50, otherwise right
   * - `left` | `right` | `below`: force that side
   */
  labelSide?: HotspotLabelSide;
};

function resolveCalloutSide(
  positionX: number,
  labelSide: HotspotLabelSide,
): "left" | "right" | "below" {
  if (labelSide === "left" || labelSide === "right" || labelSide === "below") {
    return labelSide;
  }
  if (labelSide === "auto") {
    return positionX < 50 ? "left" : "right";
  }
  if (positionX < 38) return "left";
  if (positionX > 62) return "right";
  return "below";
}

export function HotspotMarker({
  hotspot,
  active,
  accentColor,
  onEnter,
  onLeave,
  labelSide = "default",
}: HotspotMarkerProps) {
  const side = resolveCalloutSide(hotspot.positionX, labelSide);
  const dotColor = active ? "#ffffff" : accentColor;

  return (
    <div
      className="sector-stats-hotspot absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${hotspot.positionX}%`, top: `${hotspot.positionY}%` }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <button
        type="button"
        className={[
          "sector-stats-dot relative flex size-3.5 cursor-pointer items-center justify-center rounded-full sm:size-4",
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
          active ? "sector-stats-dot-active" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ backgroundColor: dotColor, color: accentColor }}
        aria-label={`${hotspot.label}: ${hotspot.value}`}
        aria-pressed={active}
      >
        <span
          className="sector-stats-dot-halo pointer-events-none absolute inset-0 rounded-full"
          style={{ backgroundColor: active ? "#ffffff" : accentColor }}
          aria-hidden
        />
      </button>

      {(hotspot.label || hotspot.value) && (
        <div
          className={[
            "pointer-events-none absolute whitespace-nowrap",
            hotspot.whiteText ? "text-white" : "text-ink",
            side === "left"
              ? "right-[calc(100%+1.35rem)] top-1/2 -translate-y-1/2 text-right"
              : "",
            side === "right"
              ? "left-[calc(100%+1.35rem)] top-1/2 -translate-y-1/2 text-left"
              : "",
            side === "below"
              ? "left-1/2 top-[calc(100%+1.15rem)] -translate-x-1/2 text-center"
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden={!active}
        >
          <div
            className={[
              "sector-stats-callout",
              active ? "is-active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {hotspot.label ? (
              <span className="block text-[0.8125rem] font-[700] leading-tight sm:text-sm">
                {hotspot.label}
              </span>
            ) : null}
            {hotspot.value ? (
              <span className="mt-0.5 block text-[0.9375rem] font-[900] leading-tight sm:text-base">
                {hotspot.value}
              </span>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
