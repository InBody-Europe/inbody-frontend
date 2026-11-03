export type WorldwideNetworkPin = {
  label: string;
  /** Percent from left edge of the map wrapper (0–100). */
  x: number;
  /** Percent from top edge of the map wrapper (0–100). */
  y: number;
  labelSide: "left" | "right";
};

/**
 * Pin positions as left%/top% on the map wrapper.
 * UK / Europe / France / Germany sit close; labelSide keeps their labels from overlapping.
 */
export const WORLDWIDE_NETWORK_PINS: WorldwideNetworkPin[] = [
  { label: "InBody UK", x: 46.5, y: 31.5, labelSide: "left" },
  { label: "InBody Europe", x: 48.2, y: 31.8, labelSide: "right" },
  { label: "InBody France", x: 47.8, y: 36, labelSide: "left" },
  { label: "InBody Germany", x: 50, y: 34, labelSide: "right" },
  { label: "InBody USA", x: 20, y: 40, labelSide: "left" },
  { label: "InBody Mexico", x: 18.1, y: 50.7, labelSide: "left" },
  { label: "InBody Latin America", x: 24.8, y: 59.5, labelSide: "left" },
  { label: "InBody Middle East Africa", x: 59, y: 50.7, labelSide: "left" },
  { label: "InBody India", x: 68.9, y: 53.1, labelSide: "left" },
  { label: "InBody China", x: 77.7, y: 45.1, labelSide: "left" },
  { label: "InBody Korean HQ", x: 81.6, y: 40.9, labelSide: "left" },
  { label: "InBody Japan", x: 86, y: 38.3, labelSide: "right" },
  { label: "InBody Asia (Malaysia)", x: 78, y: 65.5, labelSide: "right" },
];
