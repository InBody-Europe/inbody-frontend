import type { HeroNavStyle } from "@/lib/hero-nav-style";

export type SectorTextTone = "default" | "white";

export type { HeroNavStyle };

/** Fixed ACF `sector_key` values — stable across translated URI slugs. */
export type SectorKey =
  | "beauty"
  | "pharmacy"
  | "corporate"
  | "fitness"
  | "physiotherapy"
  | "medical"
  | "cardiology"
  | "diabetes"
  | "geriatrics"
  | "lymphology"
  | "nephrology"
  | "nutritional-medicine"
  | "preventive-healthcare"
  | "research"
  | "sports-medicine"
  | "glim";

export const SECTOR_KEYS: readonly SectorKey[] = [
  "beauty",
  "pharmacy",
  "corporate",
  "fitness",
  "physiotherapy",
  "medical",
  "cardiology",
  "diabetes",
  "geriatrics",
  "lymphology",
  "nephrology",
  "nutritional-medicine",
  "preventive-healthcare",
  "research",
  "sports-medicine",
  "glim",
] as const;

export type SectorTheme = {
  gradient: string;
  navTone: string;
  textTone: SectorTextTone;
  heroNavStyle: HeroNavStyle;
  /** Accent for intro / why heading highlights and other sector-branded emphasis. */
  accentColor: string;
  /** Testimonials card band background (opacity applied separately). */
  testimonialCardBackground: string;
  /** Opacity for the card background layer only (content stays opaque). */
  testimonialCardOpacity: number;
  /** Decorative quote-mark fill on testimonial cards. */
  testimonialQuoteColor: string;
  /** Hero overlay opacity. Defaults to 1. */
  heroOverlayOpacity?: number;
  /**
   * When textTone is "white", keep the heading highlight in accentColor (red)
   * instead of white. Used on some medical application heroes.
   */
  heroHighlightAccent?: boolean;
  /** Active pill on the Medical Applications menu. Defaults to `gradient` when omitted. */
  applicationsActiveBackground?: string;
  /** Active pill text color. Defaults to white. */
  applicationsActiveColor?: string;
};

/** Client-side sector order — matches homepage sectors block. */
export const SECTOR_ORDER = [
  "fitness",
  "corporate",
  "beauty",
  "pharmacy",
  "medical",
] as const;

/** InBody red — heading highlights on medical application pages. */
const MEDICAL_ACCENT = "#971B2F";

/** Neutral fallback when a sector / sub-sector has no theme entry yet. */
const NEUTRAL_THEME: SectorTheme = {
  gradient:
    "linear-gradient(180deg, #B2B4B8 0%, rgba(178, 180, 184, 0.2) 54%)",
  navTone: "#B2B4B8",
  textTone: "default",
  heroNavStyle: "default",
  accentColor: "#4B4F5A",
  testimonialCardBackground:
    "radial-gradient(594.37% 295.04% at 53.62% 39.99%, #B2B4B8 0%, #A2B2C8 100%)",
  testimonialCardOpacity: 0.41,
  testimonialQuoteColor: "#A2B2C8",
};

/** Base for medical application pages — accent highlights always InBody red. */
const MEDICAL_APP_BASE: SectorTheme = {
  ...NEUTRAL_THEME,
  accentColor: MEDICAL_ACCENT,
  testimonialQuoteColor: MEDICAL_ACCENT,
};

const SECTOR_THEMES: Record<SectorKey, SectorTheme> = {
  beauty: {
    gradient:
      "linear-gradient(287deg, #B76B77 -26.4%, rgba(244, 206, 202, 0.23) 35.01%, #B76B77 108.58%)",
    navTone: "#B76B77",
    textTone: "default",
    heroNavStyle: "default",
    accentColor: "#971B2F",
    testimonialCardBackground:
      "radial-gradient(133.63% 154.36% at -25.61% 37.15%, #B76B77 0%, #F4CECA 100%)",
    testimonialCardOpacity: 0.41,
    testimonialQuoteColor: "#971B2F",
  },
  fitness: {
    gradient:
      "linear-gradient(90deg, #272F36 0.06%, rgba(255, 255, 255, 0.00) 230.33%)",
    navTone: "#272F36",
    textTone: "white",
    heroNavStyle: "light",
    accentColor: "#474745",
    testimonialCardBackground:
      "linear-gradient(167deg, rgba(237, 237, 238, 0.50) 0%, #E7E7E8 42.48%, rgba(237, 237, 238, 0.50) 85.5%)",
    testimonialCardOpacity: 1,
    testimonialQuoteColor: "#E6E6E6",
  },
  pharmacy: {
    gradient:
      "linear-gradient(19deg, #B2B4B8 21.01%, rgba(255, 255, 255, 0.00) 85.33%)",
    navTone: "#B2B4B8",
    textTone: "default",
    heroNavStyle: "default",
    accentColor: "#971B2F",
    testimonialCardBackground:
      "radial-gradient(594.37% 295.04% at 53.62% 39.99%, #B2B4B8 0%, #A2B2C8 100%)",
    testimonialCardOpacity: 0.41,
    testimonialQuoteColor: "#A2B2C8",
  },
  corporate: {
    gradient:
      "linear-gradient(88deg, #67767F 6.22%, rgba(178, 180, 184, 0.50) 52.35%, rgba(255, 255, 255, 0.00) 103.33%)",
    navTone: "#67767F",
    textTone: "white",
    heroNavStyle: "light",
    accentColor: "#971B2F",
    testimonialCardBackground:
      "linear-gradient(53deg, #67767F 43.44%, #B2B4B8 74.54%, #FFF 108.92%)",
    testimonialCardOpacity: 0.41,
    testimonialQuoteColor: "#67767F",
  },
  medical: {
    gradient:
      "linear-gradient(81deg, #A2B2C8 25.74%, rgba(255, 255, 255, 0.00) 74.23%, #A2B2C8 131.14%)",
    navTone: "#A2B2C8",
    textTone: "default",
    heroNavStyle: "default",
    accentColor: MEDICAL_ACCENT,
    testimonialCardBackground:
      "radial-gradient(618.27% 359.78% at 79.53% 28.84%, #A2B2C8 0%, #FFF 46%, #A2B2C8 100%)",
    testimonialCardOpacity: 0.41,
    testimonialQuoteColor: MEDICAL_ACCENT,
    applicationsActiveBackground:
      "linear-gradient(0deg, #FFF -64.64%, #A2B2C8 228.44%)",
    applicationsActiveColor: "#474745",
  },
  // Medical application sub-pages — hero overlays + menu active styles; highlights always red.
  cardiology: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #285780 7.35%, rgba(178, 180, 184, 0.20) 73.84%)",
    navTone: "#285780",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "linear-gradient(138deg, rgba(40, 87, 128, 0.10) -99.76%, rgba(40, 87, 128, 0.20) 197.51%)",
    applicationsActiveColor: "#474745",
  },
  diabetes: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #A6BBC8 -5.16%, rgba(178, 180, 184, 0.20) 51.18%)",
    navTone: "#A6BBC8",
    textTone: "white",
    heroNavStyle: "light",
    heroHighlightAccent: true,
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "linear-gradient(139deg, #285780 -71.23%, #A6BBC8 167.11%)",
    applicationsActiveColor: "#FFFFFF",
  },
  geriatrics: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #A2B2C8 16.19%, rgba(178, 180, 184, 0.20) 72.53%)",
    navTone: "#A2B2C8",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(432.3% 177.96% at -54.7% 93.34%, #A2B2C8 0%, #B2B4B8 81.89%, #A2B2C8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  lymphology: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #971B2F -5.16%, rgba(178, 180, 184, 0.20) 51.18%)",
    navTone: "#971B2F",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(432.3% 177.96% at -54.7% 93.34%, rgba(151, 27, 47, 0.30) 0%, #B2B4B8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  nephrology: {
    ...MEDICAL_APP_BASE,
    // Hero overlay: 0% #285780 @ 100%, 54% #B2B4B8 @ 20% — diagonal top-left → bottom-right.
    gradient:
      "linear-gradient(to bottom right, #285780 0%, rgba(178, 180, 184, 0.2) 54%)",
    navTone: "#285780",
    textTone: "white",
    heroNavStyle: "light",
    heroHighlightAccent: true,
    testimonialCardBackground:
      "radial-gradient(618.27% 359.78% at 79.53% 28.84%, #285780 0%, #B2B4B8 100%)",
    applicationsActiveBackground:
      "radial-gradient(circle, #285780 0%, #333F48 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  "nutritional-medicine": {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #971B2F 10.77%, rgba(178, 180, 184, 0.20) 67.12%)",
    navTone: "#971B2F",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(312.96% 119.26% at -14.46% 63.11%, rgba(151, 27, 47, 0.30) 0%, #B2B4B8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  "preventive-healthcare": {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #B2B4B8 14.01%, rgba(51, 63, 72, 0.10) 70.35%)",
    navTone: "#B2B4B8",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(265.48% 133.09% at 3.97% 102.11%, #333F48 0%, #B2B4B8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  research: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #A6BBC8 -5.16%, rgba(162, 178, 200, 0.20) 51.18%)",
    navTone: "#A6BBC8",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(432.3% 177.96% at -54.7% 93.34%, #A2B2C8 0%, #A6BBC8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  "sports-medicine": {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #333F48 -5.16%, rgba(178, 180, 184, 0.20) 51.18%)",
    navTone: "#333F48",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(432.3% 177.96% at -54.7% 93.34%, #333F48 18.27%, #B2B4B8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  physiotherapy: {
    ...MEDICAL_APP_BASE,
    gradient:
      "linear-gradient(85deg, #333F48 -5.16%, rgba(178, 180, 184, 0.20) 51.18%)",
    navTone: "#333F48",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0.88,
    applicationsActiveBackground:
      "radial-gradient(432.3% 177.96% at -54.7% 93.34%, #333F48 18.27%, #B2B4B8 100%)",
    applicationsActiveColor: "#FFFFFF",
  },
  glim: {
    ...MEDICAL_APP_BASE,
    gradient: "transparent",
    navTone: "#333F48",
    textTone: "white",
    heroNavStyle: "light",
    heroOverlayOpacity: 0,
    // Opaque stops — rgba fades washed out on the white applications chip.
    applicationsActiveBackground:
      "radial-gradient(265.48% 133.09% at 3.97% 102.11%, #333F48 0%, #B2B4B8 51.92%, #971B2F 100%)",
    applicationsActiveColor: "#FFFFFF",
    testimonialCardBackground:
      "radial-gradient(265.48% 133.09% at 3.97% 102.11%, #333F48 0%, #B2B4B8 51.92%, #971B2F 100%)",
  },
};

const SLUG_ALIASES: Record<string, SectorKey> = {
  "corporate-wellness": "corporate",
};

export function isSectorKey(value: string): value is SectorKey {
  return (SECTOR_KEYS as readonly string[]).includes(value);
}

/**
 * Resolve the stable theme/testimonial key for a sector page.
 * Prefers ACF `sector_key[0]`; falls back to the last URI segment when missing.
 */
export function resolveSectorKey(
  sectorPageContent:
    | { sector_key?: string[] | string | null }
    | null
    | undefined,
  uri: string,
): SectorKey | null {
  const raw = sectorPageContent?.sector_key;
  const fromAcf = (
    Array.isArray(raw) ? raw[0] : typeof raw === "string" ? raw : ""
  )
    ?.trim()
    .toLowerCase();

  if (fromAcf && isSectorKey(fromAcf)) {
    return fromAcf;
  }

  const segment =
    uri
      .replace(/\/+$/, "")
      .split("/")
      .filter(Boolean)
      .pop()
      ?.trim()
      .toLowerCase() ?? "";
  const fromUri = SLUG_ALIASES[segment] ?? segment;

  if (process.env.NODE_ENV !== "production") {
    if (!fromAcf) {
      console.warn(
        `[sector-theme] sector_key missing for ${uri} — falling back to URI segment "${segment}".`,
      );
    } else {
      console.warn(
        `[sector-theme] Unknown sector_key "${fromAcf}" for ${uri} — falling back to URI segment "${segment}".`,
      );
    }
  }

  if (fromUri && isSectorKey(fromUri)) {
    return fromUri;
  }

  return null;
}

export function getSectorTheme(
  key: SectorKey | string | null | undefined,
): SectorTheme {
  if (!key) return NEUTRAL_THEME;

  const normalized = key.trim().toLowerCase();
  const resolved = SLUG_ALIASES[normalized] ?? normalized;

  if (isSectorKey(resolved)) {
    return SECTOR_THEMES[resolved];
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `[sector-theme] No theme entry for "${normalized}" — using neutral fallback.`,
    );
  }

  return NEUTRAL_THEME;
}
