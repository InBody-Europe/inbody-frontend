import { fetchGraphQL } from "@/lib/graphql/client";
import type { HeroCta } from "@/lib/graphql/homepage";
import {
  getGravityForm,
  type GravityFormData,
} from "@/lib/gravity-forms";
import {
  normalizeModelCta,
  type ModelCtaBlockData,
} from "@/lib/graphql/model-cta";
import { normalizeOEmbed } from "@/lib/oembed-video";
import { resolveSectorKey, type SectorKey } from "@/lib/sector-theme";
import { cleanText, splitParagraphs } from "@/lib/text";
import { toFrontendHref, wordpressMediaSrc } from "@/lib/wordpress";

const LIST_SECTOR_SLUGS_QUERY = /* GraphQL */ `
  query ListSectorSlugs {
    sectors(first: 100) {
      nodes {
        uri
      }
    }
  }
`;

const MEDICAL_APPLICATIONS_QUERY = /* GraphQL */ `
  query MedicalApplications {
    sector(id: "/sector/medical/", idType: URI) {
      title
      uri
      children {
        nodes {
          ... on Sector {
            title
            slug
            uri
          }
        }
      }
    }
  }
`;

const SECTOR_PAGE_QUERY = /* GraphQL */ `
  query GetSector($slug: ID!) {
    sector(id: $slug, idType: URI) {
      title
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      sectorPageContent {
        sector_key
        sector_hero_heading_line_1
        sector_hero_heading_highlight
        sector_hero_cta {
          url
          title
          target
        }
        sector_hero_cta_secondary {
          url
          title
          target
        }
        sector_intro_media_type
        sector_intro_image {
          node {
            sourceUrl
            altText
          }
        }
        sector_intro_video
        sector_intro_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        sector_intro_heading_line_1
        sector_intro_heading_highlight
        sectorIntroParagraphs
        sector_why_heading
        sector_why_heading_highlight
        sector_why_cards {
          icon {
            node {
              sourceUrl
              altText
            }
          }
          title
          description
        }
        sector_stats_heading_line_1
        sector_stats_heading_highlight
        sector_stats_paragraphs
        sector_stats_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        sector_stats_image {
          node {
            sourceUrl
            altText
          }
        }
        sectorStatsImagePosition
        sectorStatsCta {
          url
          title
          target
        }
        sector_stats_cta_secondary {
          url
          title
          target
        }
        sector_stats_hotspots {
          label
          value
          positionX
          positionY
          whiteText
        }
        sector_integrations_heading
        sector_integrations_description
        sector_integrations_logos {
          logo {
            node {
              sourceUrl
              altText
            }
          }
        }
        sector_story_heading_line_1
        sector_story_heading_highlight
        sector_story_description
        sectorStoryBackgroundAsset {
          node {
            sourceUrl
            altText
          }
        }
        sector_story_cards {
          mediaType
          image {
            node {
              sourceUrl
              altText
            }
          }
          video
        }
        sectorDeviceCtaBackgroundAsset {
          node {
            sourceUrl
            altText
          }
        }
        headingLineStart
        headingHighlight
        headingLineEnd
        cta {
          url
          title
          target
        }
        products {
          nodes {
            ... on Product {
              id
              title
              slug
              featuredImage {
                node {
                  sourceUrl
                  altText
                  mediaDetails {
                    width
                    height
                  }
                }
              }
            }
          }
        }
        sector_contact_heading_line_1
        sector_contact_heading_highlight
        sector_contact_form_id
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
};

type ListSectorSlugsResponse = {
  sectors: {
    nodes: Array<{ uri: string | null }>;
  } | null;
};

type MedicalApplicationsResponse = {
  sector: {
    title: string | null;
    uri: string | null;
    children: {
      nodes: Array<{
        title: string | null;
        slug: string | null;
        uri: string | null;
      } | null>;
    } | null;
  } | null;
};

type SectorPageResponse = {
  sector: {
    title: string | null;
    featuredImage: {
      node: MediaNode | null;
    } | null;
    sectorPageContent: {
      sector_key: string[] | string | null;
      sector_hero_heading_line_1: string | null;
      sector_hero_heading_highlight: string | null;
      sector_hero_cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      sector_hero_cta_secondary: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      sector_intro_media_type: string[] | string | null;
      sector_intro_image: {
        node: MediaNode | null;
      } | null;
      sector_intro_video: string | null;
      sector_intro_background_asset: {
        node: MediaNode | null;
      } | null;
      sector_intro_heading_line_1: string | null;
      sector_intro_heading_highlight: string | null;
      sectorIntroParagraphs: string | null;
      sector_why_heading: string | null;
      sector_why_heading_highlight: string | null;
      sector_why_cards: Array<{
        icon: { node: MediaNode | null } | null;
        title: string | null;
        description: string | null;
      } | null> | null;
      sector_stats_heading_line_1: string | null;
      sector_stats_heading_highlight: string | null;
      sector_stats_paragraphs: string | null;
      sector_stats_background_asset: {
        node: MediaNode | null;
      } | null;
      sector_stats_image: {
        node: MediaNode | null;
      } | null;
      sectorStatsImagePosition: string[] | string | null;
      sectorStatsCta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      sector_stats_cta_secondary: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      sector_stats_hotspots: Array<{
        label: string | null;
        value: string | null;
        positionX: number | string | null;
        positionY: number | string | null;
        whiteText: boolean | null;
      } | null> | null;
      sector_integrations_heading: string | null;
      sector_integrations_description: string | null;
      sector_integrations_logos: Array<{
        logo: { node: MediaNode | null } | null;
      } | null> | null;
      sector_story_heading_line_1: string | null;
      sector_story_heading_highlight: string | null;
      sector_story_description: string | null;
      sectorStoryBackgroundAsset: {
        node: MediaNode | null;
      } | null;
      sector_story_cards: Array<{
        mediaType: string[] | string | null;
        image: { node: MediaNode | null } | null;
        video: string | null;
      } | null> | null;
      sectorDeviceCtaBackgroundAsset: {
        node: MediaNode | null;
      } | null;
      headingLineStart: string | null;
      headingHighlight: string | null;
      headingLineEnd: string | null;
      cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      products: {
        nodes: Array<{
          id: string;
          title: string | null;
          slug: string | null;
          featuredImage: {
            node: {
              sourceUrl: string | null;
              altText: string | null;
              mediaDetails: {
                width: number | null;
                height: number | null;
              } | null;
            } | null;
          } | null;
        } | null>;
      } | null;
      sector_contact_heading_line_1: string | null;
      sector_contact_heading_highlight: string | null;
      sector_contact_form_id: number | null;
    } | null;
  } | null;
};

export type SectorHeroImage = {
  src: string;
  alt: string;
};

export type SectorHeroData = {
  headingLine1: string | null;
  headingHighlight: string | null;
  cta: HeroCta | null;
  ctaSecondary: HeroCta | null;
  image: SectorHeroImage | null;
};

export type SectorIntroMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; embed: string };

export type SectorIntroData = {
  media: SectorIntroMedia;
  background: { src: string; alt: string } | null;
  headingLine1: string | null;
  headingHighlight: string | null;
  paragraphs: string[];
};

export type SectorWhyCard = {
  icon: { src: string; alt: string } | null;
  title: string;
  description: string;
};

export type SectorWhyData = {
  heading: string | null;
  headingHighlight: string | null;
  cards: SectorWhyCard[];
};

export type SectorStatsHotspot = {
  label: string;
  value: string;
  positionX: number;
  positionY: number;
  whiteText: boolean;
};

export type SectorStatsData = {
  headingLine1: string | null;
  headingHighlight: string | null;
  paragraphs: string[];
  background: { src: string; alt: string } | null;
  image: { src: string; alt: string } | null;
  imagePosition: "left" | "right";
  cta: HeroCta | null;
  ctaSecondary: HeroCta | null;
  hotspots: SectorStatsHotspot[];
};

export type MedicalApplicationItem = {
  title: string;
  slug: string;
  uri: string;
};

export type SectorIntegrationsLogo = {
  src: string;
  alt: string;
};

export type SectorIntegrationsData = {
  heading: string | null;
  description: string | null;
  logos: SectorIntegrationsLogo[];
};

export type SectorStoryCard =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; embed: string };

export type SectorStoryData = {
  headingLine1: string | null;
  headingHighlight: string | null;
  paragraphs: string[];
  background: { src: string; alt: string } | null;
  cards: SectorStoryCard[];
};

export type SectorDeviceCtaData = ModelCtaBlockData & {
  background: { src: string; alt: string } | null;
};

export type SectorContactData = {
  headingLine1: string;
  headingHighlight: string;
  form: GravityFormData;
};

export type SectorPageData = {
  title: string;
  /** Fixed ACF key for theme / testimonials — independent of translated URI slug. */
  sectorKey: SectorKey | null;
  /** WP URI used for this page (e.g. /sector/medical/nephrology/). */
  uri: string;
  hero: SectorHeroData;
  intro: SectorIntroData | null;
  why: SectorWhyData | null;
  stats: SectorStatsData | null;
  story: SectorStoryData | null;
  integrations: SectorIntegrationsData | null;
  deviceCta: SectorDeviceCtaData | null;
  contact: SectorContactData | null;
};

/** Build WPGraphQL URI from a catch-all slug segment list (or a single string). */
export function sectorUri(slug: string | string[]) {
  const parts = (Array.isArray(slug) ? slug : [slug])
    .flatMap((part) => part.split("/"))
    .map((part) => part.trim())
    .filter(Boolean);
  return `/sector/${parts.join("/")}/`;
}

export function sectorThemeSlug(slug: string | string[]) {
  const parts = Array.isArray(slug) ? slug : [slug];
  return parts[parts.length - 1]?.trim().toLowerCase() || "pharmacy";
}

/** Convert "/sector/medical/nephrology/" → ["medical", "nephrology"]. */
function uriToSlugParams(uri: string): string[] | null {
  const match = uri.trim().match(/^\/sector\/(.+?)\/?$/);
  if (!match?.[1]) return null;
  const parts = match[1].split("/").map((p) => p.trim()).filter(Boolean);
  return parts.length > 0 ? parts : null;
}

/** ACF Select fields often arrive as `["value"]` — always take the first entry. */
function firstSelect(value: string[] | string | null | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function mapCta(
  cta: {
    url: string | null;
    title: string | null;
    target: string | null;
  } | null | undefined,
): HeroCta | null {
  const title = cta?.title?.trim();
  const url = cta?.url?.trim();
  if (!title || !url) return null;

  return {
    title: cleanText(title),
    url: toFrontendHref(url),
    target: cta?.target?.trim() || undefined,
  };
}

function mapIntroMedia(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorIntroMedia | null {
  if (!content) return null;

  const mediaType = firstSelect(content.sector_intro_media_type);

  if (mediaType === "image") {
    const sourceUrl = content.sector_intro_image?.node?.sourceUrl;
    if (!sourceUrl) return null;

    return {
      type: "image",
      src: wordpressMediaSrc(sourceUrl),
      alt: content.sector_intro_image?.node?.altText?.trim() ?? "",
    };
  }

  if (mediaType === "video") {
    const embed = content.sector_intro_video?.trim() ?? "";
    if (!embed || !normalizeOEmbed(embed)) return null;

    return {
      type: "video",
      embed,
    };
  }

  return null;
}

function mapIntro(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorIntroData | null {
  if (!content) return null;

  const media = mapIntroMedia(content);
  if (!media) return null;

  const backgroundNode = content.sector_intro_background_asset?.node;
  const background = backgroundNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(backgroundNode.sourceUrl),
        alt: backgroundNode.altText?.trim() ?? "",
      }
    : null;

  const headingLine1 = content.sector_intro_heading_line_1?.trim()
    ? cleanText(content.sector_intro_heading_line_1)
    : null;
  const headingHighlight = content.sector_intro_heading_highlight?.trim()
    ? cleanText(content.sector_intro_heading_highlight)
    : null;
  const paragraphs = splitParagraphs(content.sectorIntroParagraphs);

  return {
    media,
    background,
    headingLine1,
    headingHighlight,
    paragraphs,
  };
}

function mapWhy(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorWhyData | null {
  if (!content) return null;

  const heading = content.sector_why_heading?.trim()
    ? cleanText(content.sector_why_heading)
    : null;
  const headingHighlight = content.sector_why_heading_highlight?.trim()
    ? cleanText(content.sector_why_heading_highlight)
    : null;

  const cards = (content.sector_why_cards ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      const title = row.title?.trim() ? cleanText(row.title) : "";
      const description = row.description?.trim()
        ? cleanText(row.description.replace(/\r\n|\n|\r/g, " ").replace(/\s+/g, " "))
        : "";
      const iconNode = row.icon?.node;
      const icon = iconNode?.sourceUrl
        ? {
            src: wordpressMediaSrc(iconNode.sourceUrl),
            alt: iconNode.altText?.trim() ?? "",
          }
        : null;

      return { icon, title, description };
    })
    .filter((card) => card.title || card.description || card.icon);

  if (!heading && !headingHighlight && cards.length === 0) return null;

  return { heading, headingHighlight, cards };
}

function toPercent(value: number | string | null | undefined): number | null {
  if (value == null || value === "") return null;
  const n = typeof value === "number" ? value : Number.parseFloat(String(value));
  if (!Number.isFinite(n)) return null;
  return Math.min(100, Math.max(0, n));
}

function mapStats(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorStatsData | null {
  if (!content) return null;

  const headingLine1 = content.sector_stats_heading_line_1?.trim()
    ? cleanText(content.sector_stats_heading_line_1)
    : null;
  const imageNode = content.sector_stats_image?.node;
  const image = imageNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(imageNode.sourceUrl),
        alt: imageNode.altText?.trim() ?? "",
      }
    : null;

  // Render when heading or image is present (device variant may omit hotspots).
  if (!headingLine1 && !image) return null;

  const backgroundNode = content.sector_stats_background_asset?.node;
  const background = backgroundNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(backgroundNode.sourceUrl),
        alt: backgroundNode.altText?.trim() ?? "",
      }
    : null;

  const headingHighlight = content.sector_stats_heading_highlight?.trim()
    ? cleanText(content.sector_stats_heading_highlight)
    : null;

  const paragraphs = splitParagraphs(content.sector_stats_paragraphs);

  const positionRaw = firstSelect(content.sectorStatsImagePosition).toLowerCase();
  const imagePosition: "left" | "right" =
    positionRaw === "left" ? "left" : "right";

  const hotspots = (content.sector_stats_hotspots ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      const positionX = toPercent(row.positionX);
      const positionY = toPercent(row.positionY);
      if (positionX == null || positionY == null) return null;

      const label = row.label?.trim() ? cleanText(row.label) : "";
      const value = row.value?.trim() ? cleanText(row.value) : "";

      return {
        label,
        value,
        positionX,
        positionY,
        whiteText: Boolean(row.whiteText),
      };
    })
    .filter((row): row is SectorStatsHotspot => Boolean(row));

  return {
    headingLine1,
    headingHighlight,
    paragraphs,
    background,
    image,
    imagePosition,
    cta: mapCta(content.sectorStatsCta),
    ctaSecondary: mapCta(content.sector_stats_cta_secondary),
    hotspots,
  };
}

function mapIntegrations(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorIntegrationsData | null {
  if (!content) return null;

  const logos = (content.sector_integrations_logos ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      const node = row.logo?.node;
      if (!node?.sourceUrl) return null;
      return {
        src: wordpressMediaSrc(node.sourceUrl),
        alt: node.altText?.trim() ?? "",
      };
    })
    .filter((logo): logo is SectorIntegrationsLogo => Boolean(logo));

  // Empty repeater (null or []) — hide the whole section.
  if (logos.length === 0) return null;

  const heading = content.sector_integrations_heading?.trim()
    ? cleanText(content.sector_integrations_heading)
    : null;
  const description = content.sector_integrations_description?.trim()
    ? cleanText(
        content.sector_integrations_description
          .replace(/\r\n|\n|\r/g, " ")
          .replace(/\s+/g, " "),
      )
    : null;

  return { heading, description, logos };
}

function mapStoryCard(
  row: NonNullable<
    NonNullable<
      NonNullable<SectorPageResponse["sector"]>["sectorPageContent"]
    >["sector_story_cards"]
  >[number],
): SectorStoryCard | null {
  if (!row) return null;

  const mediaType = firstSelect(row.mediaType);

  if (mediaType === "image") {
    const sourceUrl = row.image?.node?.sourceUrl;
    if (!sourceUrl) return null;
    return {
      type: "image",
      src: wordpressMediaSrc(sourceUrl),
      alt: row.image?.node?.altText?.trim() ?? "",
    };
  }

  if (mediaType === "video") {
    const embed = row.video?.trim() ?? "";
    if (!embed || !normalizeOEmbed(embed)) return null;
    return { type: "video", embed };
  }

  return null;
}

function mapStory(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorStoryData | null {
  if (!content) return null;

  const cards = (content.sector_story_cards ?? [])
    .map(mapStoryCard)
    .filter((card): card is SectorStoryCard => Boolean(card))
    .slice(0, 2);

  if (cards.length === 0) return null;

  const backgroundNode = content.sectorStoryBackgroundAsset?.node;
  const background = backgroundNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(backgroundNode.sourceUrl),
        alt: backgroundNode.altText?.trim() ?? "",
      }
    : null;

  const headingLine1 = content.sector_story_heading_line_1?.trim()
    ? cleanText(content.sector_story_heading_line_1)
    : null;
  const headingHighlight = content.sector_story_heading_highlight?.trim()
    ? cleanText(content.sector_story_heading_highlight)
    : null;

  return {
    headingLine1,
    headingHighlight,
    paragraphs: splitParagraphs(content.sector_story_description),
    background,
    cards,
  };
}

function mapDeviceCta(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): SectorDeviceCtaData | null {
  if (!content) return null;

  // Heading alone is not enough — cloned ACF defaults can still hold text.
  const productNodes = (content.products?.nodes ?? []).filter(Boolean);
  if (productNodes.length === 0) return null;

  const block = normalizeModelCta({
    headingLineStart: content.headingLineStart?.trim()
      ? cleanText(content.headingLineStart)
      : null,
    headingHighlight: content.headingHighlight?.trim()
      ? cleanText(content.headingHighlight)
      : null,
    headingLineEnd: content.headingLineEnd?.trim()
      ? cleanText(content.headingLineEnd)
      : null,
    cta: content.cta,
    products: content.products,
  });

  if (!block || block.products.length === 0) return null;

  const backgroundNode = content.sectorDeviceCtaBackgroundAsset?.node;
  const background = backgroundNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(backgroundNode.sourceUrl),
        alt: backgroundNode.altText?.trim() ?? "",
      }
    : null;

  return { ...block, background };
}

async function mapContact(
  content: NonNullable<SectorPageResponse["sector"]>["sectorPageContent"],
): Promise<SectorContactData | null> {
  if (!content) return null;

  const formId = content.sector_contact_form_id;
  if (typeof formId !== "number" || formId <= 0) return null;

  const form = await getGravityForm(formId);
  if (!form) return null;

  const headingLine1 = content.sector_contact_heading_line_1?.trim()
    ? cleanText(content.sector_contact_heading_line_1)
    : "Get in";
  const headingHighlight = content.sector_contact_heading_highlight?.trim()
    ? cleanText(content.sector_contact_heading_highlight)
    : "touch";

  return { headingLine1, headingHighlight, form };
}

export async function getSectorSlugs(): Promise<Array<{ slug: string[] }>> {
  try {
    const data = await fetchGraphQL<ListSectorSlugsResponse>(LIST_SECTOR_SLUGS_QUERY);
    return (data.sectors?.nodes ?? [])
      .map((node) => (node.uri ? uriToSlugParams(node.uri) : null))
      .filter((slug): slug is string[] => Boolean(slug))
      .map((slug) => ({ slug }));
  } catch (error) {
    console.error("Failed to list sector slugs from WordPress:", error);
    return [];
  }
}

/** Medical hub + children for the Applications menu (sorted A–Z by title). */
export async function getMedicalApplications(): Promise<MedicalApplicationItem[]> {
  // TODO(wpml): replace fixed /sector/medical/ query with parent/children of the current
  // sector, so it works with translated slugs.
  try {
    const data = await fetchGraphQL<MedicalApplicationsResponse>(
      MEDICAL_APPLICATIONS_QUERY,
    );
    const parentUri = data.sector?.uri?.trim() || "/sector/medical/";
    const parentTitle = cleanText(data.sector?.title?.trim() || "Medical");

    const children = (data.sector?.children?.nodes ?? [])
      .filter((node): node is NonNullable<typeof node> => Boolean(node?.uri && node.slug))
      .map((node) => ({
        title: cleanText(node.title?.trim() || node.slug || ""),
        slug: node.slug!.trim(),
        uri: node.uri!.trim(),
      }))
      .filter((item) => item.title);

    return [
      { title: parentTitle, slug: "medical", uri: parentUri },
      ...children,
    ].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  } catch (error) {
    console.error("Failed to load medical applications from WordPress:", error);
    return [];
  }
}

export async function getSectorPage(
  slug: string | string[],
): Promise<SectorPageData | null> {
  const uri = sectorUri(slug);
  try {
    const data = await fetchGraphQL<SectorPageResponse>(SECTOR_PAGE_QUERY, {
      slug: uri,
    });
    const sector = data.sector;
    if (!sector?.title?.trim()) return null;

    const content = sector.sectorPageContent;
    const imageNode = sector.featuredImage?.node;
    const image = imageNode?.sourceUrl
      ? {
          src: wordpressMediaSrc(imageNode.sourceUrl),
          alt: imageNode.altText?.trim() ?? "",
        }
      : null;

    const headingLine1 = content?.sector_hero_heading_line_1?.trim()
      ? cleanText(content.sector_hero_heading_line_1)
      : null;
    const headingHighlight = content?.sector_hero_heading_highlight?.trim()
      ? cleanText(content.sector_hero_heading_highlight)
      : null;

    const contact = await mapContact(content);
    const sectorKey = resolveSectorKey(content, uri);

    return {
      title: cleanText(sector.title),
      sectorKey,
      uri,
      hero: {
        headingLine1,
        headingHighlight,
        cta: mapCta(content?.sector_hero_cta ?? null),
        ctaSecondary: mapCta(content?.sector_hero_cta_secondary ?? null),
        image,
      },
      intro: mapIntro(content),
      why: mapWhy(content),
      stats: mapStats(content),
      story: mapStory(content),
      integrations: mapIntegrations(content),
      deviceCta: mapDeviceCta(content),
      contact,
    };
  } catch (error) {
    console.error(`Failed to load sector "${uri}" from WordPress:`, error);
    return null;
  }
}
