import type { HeroNavStyle } from "@/lib/hero-nav-style";

export type SectorTextTone = "default" | "white";

export type { HeroNavStyle };

export type SectorTheme = {
  gradient: string;
  navTone: string;
  textTone: SectorTextTone;
  heroNavStyle: HeroNavStyle;
};

/** Client-side sector order — matches homepage sectors block. */
export const SECTOR_ORDER = [
  "fitness",
  "corporate",
  "beauty",
  "pharmacy",
  "medical",
] as const;

const SECTOR_THEMES = {
  beauty: {
    gradient:
      "linear-gradient(287deg, #B76B77 -26.4%, rgba(244, 206, 202, 0.23) 35.01%, #B76B77 108.58%)",
    navTone: "#B76B77",
    textTone: "default",
    heroNavStyle: "default",
  },
  fitness: {
    gradient:
      "linear-gradient(90deg, #272F36 0.06%, rgba(255, 255, 255, 0.00) 230.33%)",
    navTone: "#272F36",
    textTone: "white",
    heroNavStyle: "light",
  },
  pharmacy: {
    gradient:
      "linear-gradient(19deg, #B2B4B8 21.01%, rgba(255, 255, 255, 0.00) 85.33%)",
    navTone: "#B2B4B8",
    textTone: "default",
    heroNavStyle: "default",
  },
  corporate: {
    gradient:
      "linear-gradient(88deg, #67767F 6.22%, rgba(178, 180, 184, 0.50) 52.35%, rgba(255, 255, 255, 0.00) 103.33%)",
    navTone: "#67767F",
    textTone: "white",
    heroNavStyle: "light",
  },
  medical: {
    gradient:
      "linear-gradient(81deg, #A2B2C8 25.74%, rgba(255, 255, 255, 0.00) 74.23%, #A2B2C8 131.14%)",
    navTone: "#A2B2C8",
    textTone: "default",
    heroNavStyle: "default",
  },
} as const satisfies Record<string, SectorTheme>;

type SectorThemeKey = keyof typeof SECTOR_THEMES;

const SLUG_ALIASES: Record<string, SectorThemeKey> = {
  "corporate-wellness": "corporate",
};

const MEDICAL_SUBSECTOR_SLUGS = new Set([
  "bariatrics",
  "cardiology",
  "diabetes",
  "intensive-care",
  "frailty-and-aging",
  "pediatrics",
  "lymphedema",
  "disease-prevention",
  "nephrology",
  "oncology",
]);

export function resolveSectorThemeKey(slug: string): SectorThemeKey {
  const normalized = slug.trim().toLowerCase();

  if (normalized in SECTOR_THEMES) {
    return normalized as SectorThemeKey;
  }

  const alias = SLUG_ALIASES[normalized];
  if (alias) return alias;

  if (MEDICAL_SUBSECTOR_SLUGS.has(normalized)) {
    return "medical";
  }

  return "pharmacy";
}

export function getSectorTheme(slug: string): SectorTheme {
  return SECTOR_THEMES[resolveSectorThemeKey(slug)];
}
