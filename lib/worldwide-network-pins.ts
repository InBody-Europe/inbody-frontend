export type WorldwideNetworkPin = {
  label: string;
  /** Percent from left edge of the map wrapper (0–100). */
  x: number;
  /** Percent from top edge of the map wrapper (0–100). */
  y: number;
  labelSide: "left" | "right";
};

/**
 * Pin positions calibrated against public/images/world-map.svg (viewBox 1619×799).
 * UK / Europe / France / Germany sit close; labelSide keeps their labels from overlapping.
 */
export const WORLDWIDE_NETWORK_PINS: WorldwideNetworkPin[] = [
  { label: "InBody UK", x: 47, y: 31.5, labelSide: "left" },
  { label: "InBody Europe", x: 50.2, y: 32.8, labelSide: "right" },
  { label: "InBody France", x: 48.3, y: 36, labelSide: "left" },
  { label: "InBody Germany", x: 52, y: 34, labelSide: "right" },
  { label: "InBody USA", x: 20, y: 36, labelSide: "left" },
  { label: "InBody Mexico", x: 20.1, y: 47.7, labelSide: "left" },
  { label: "InBody Latin America", x: 32.8, y: 67.5, labelSide: "left" },
  { label: "InBody Middle East Africa", x: 60, y: 46.7, labelSide: "left" },
  { label: "InBody India", x: 69.9, y: 50.1, labelSide: "left" },
  { label: "InBody China", x: 77.7, y: 38.1, labelSide: "left" },
  { label: "InBody Korean HQ", x: 82.6, y: 36.9, labelSide: "left" },
  { label: "InBody Japan", x: 86, y: 38.3, labelSide: "right" },
  { label: "InBody Asia (Malaysia)", x: 79, y: 61.5, labelSide: "right" },
];
