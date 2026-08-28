import { fetchGraphQL } from "@/lib/graphql/client";
import type { HeroCta, HeroImage } from "@/lib/graphql/homepage";
import { getGravityForm, type GravityFormData } from "@/lib/gravity-forms";
import { wordpressMediaSrc } from "@/lib/wordpress";

const LIST_PRODUCT_SLUGS_QUERY = /* GraphQL */ `
  query ListProductSlugs {
    products(first: 20) {
      nodes {
        slug
      }
    }
  }
`;

const PRODUCT_PAGE_QUERY = /* GraphQL */ `
  query ProductPage($slug: ID!) {
    product(id: $slug, idType: SLUG) {
      title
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
      productPageContent {
        heroTagline
        heroCta {
          url
          title
          target
        }
        introImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        introTagline
        introDescription {
          paragraph
        }
        introCta {
          url
          title
          target
        }
        headingLineStart
        headingHightlight
        features {
          icon {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          title
          description
        }
        highlights {
          image {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          headingLine1
          headingLine2
          highlightedLine
          imagePosition
          description {
            paragraph
          }
        }
        parametersHeadingStart
        parametersHeadingHighlight
        parametersImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        parameters {
          title
          description
          note
        }
        healthCornerImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        healthCornerHeadingStart
        healthCornerHeadingBold
        healthCornerDescription
        health_corner_image_position
        # Result sheet fields are still registered as snake_case in WPGraphQL.
        resultsheet_heading_start
        resultsheet_heading_highlight
        resultsheet_description {
          paragraph
        }
        resultsheet_image {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        resultsheet_cta {
          url
          title
          target
        }
        gatedHeadingLine1
        gatedHeadingHighlight
        # Live WP field name is gravityFormId (not gatedFormId).
        gravityFormId
      }
    }
  }
`;

type ListProductSlugsResponse = {
  products: {
    nodes: Array<{
      slug: string | null;
    } | null>;
  } | null;
};

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
  mediaDetails: {
    width: number | null;
    height: number | null;
  } | null;
} | null;

type ProductPageResponse = {
  product: {
    title: string | null;
    featuredImage: { node: MediaNode } | null;
    productPageContent: {
      heroTagline: string | null;
      heroCta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      introImage: { node: MediaNode } | null;
      introTagline: string | null;
      introDescription: Array<{ paragraph: string | null }> | null;
      introCta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      headingLineStart: string | null;
      headingHightlight: string | null;
      features: Array<{
        icon: { node: MediaNode } | null;
        title: string | null;
        description: string | null;
      } | null> | null;
      highlights: Array<{
        image: { node: MediaNode } | null;
        headingLine1: string | null;
        headingLine2: string | null;
        // ACF Select fields return arrays in WPGraphQL (e.g. ["line_1"], ["right"]).
        highlightedLine: string[] | string | null;
        imagePosition: string[] | string | null;
        description: Array<{ paragraph: string | null }> | null;
      } | null> | null;
      parametersHeadingStart: string | null;
      parametersHeadingHighlight: string | null;
      parametersImage: { node: MediaNode } | null;
      parameters: Array<{
        title: string | null;
        description: string | null;
        note: string | null;
      } | null> | null;
      healthCornerImage: { node: MediaNode } | null;
      healthCornerHeadingStart: string | null;
      healthCornerHeadingBold: string | null;
      healthCornerDescription: string | null;
      health_corner_image_position: string[] | string | null;
      resultsheet_heading_start: string | null;
      resultsheet_heading_highlight: string | null;
      resultsheet_description: Array<{ paragraph: string | null }> | null;
      resultsheet_image: { node: MediaNode } | null;
      resultsheet_cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      gatedHeadingLine1: string | null;
      gatedHeadingHighlight: string | null;
      gravityFormId: number | null;
    } | null;
  } | null;
};

export type ProductHeroData = {
  title: string;
  tagline: string | null;
  cta: HeroCta | null;
  image: HeroImage | null;
};

export type ProductIntroData = {
  title: string;
  tagline: string | null;
  paragraphs: string[];
  cta: HeroCta | null;
  image: HeroImage | null;
};

export type ProductFeature = {
  title: string;
  paragraphs: string[];
  icon: HeroImage | null;
};

export type ProductFeatureGridData = {
  headingLineStart: string;
  headingHighlight: string;
  features: ProductFeature[];
};

export type ProductHighlight = {
  headingLine1: string;
  headingLine2: string;
  highlightedLine: "line_1" | "line_2";
  imagePosition: "left" | "right";
  paragraphs: string[];
  image: HeroImage | null;
};

export type ProductHighlightsData = {
  highlights: ProductHighlight[];
};

export type ProductParameter = {
  title: string;
  description: string;
  note: string | null;
};

export type ProductParametersData = {
  headingStart: string;
  headingHighlight: string;
  image: HeroImage | null;
  /** Always 6 items from ACF (min/max rows = 6). Index 0–2 left, 3–5 right. */
  parameters: ProductParameter[];
};

export type ProductHealthCornerData = {
  headingStart: string;
  headingBold: string;
  paragraphs: string[];
  image: HeroImage | null;
  imagePosition: "left" | "right";
};

export type ProductResultSheetData = {
  headingStart: string;
  headingHighlight: string;
  paragraphs: string[];
  image: HeroImage | null;
  cta: HeroCta | null;
};

export type ProductGatedFormData = {
  headingLine1: string;
  headingHighlight: string;
  form: GravityFormData;
};

export type ProductPageData = {
  hero: ProductHeroData;
  intro: ProductIntroData | null;
  features: ProductFeatureGridData | null;
  highlights: ProductHighlightsData | null;
  parameters: ProductParametersData | null;
  healthCorner: ProductHealthCornerData | null;
  resultSheet: ProductResultSheetData | null;
  gatedForm: ProductGatedFormData | null;
};

function cleanText(value: string) {
  return value.replace(/\u200b/g, "").trim();
}

/** ACF Select fields often arrive as `["value"]` — always take the first entry. */
function firstSelect(value: string[] | string | null | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function splitDescription(description: string) {
  return description
    .split(/\r?\n\s*\r?\n/)
    .map((chunk) => cleanText(chunk.replace(/\r?\n/g, " ")))
    .filter(Boolean);
}

function mapCta(
  cta: { url: string | null; title: string | null; target: string | null } | null | undefined,
): HeroCta | null {
  const title = cta?.title?.trim();
  const url = cta?.url?.trim();
  if (!title || !url) return null;
  return {
    url,
    title,
    target: cta?.target?.trim() || undefined,
  };
}

function mapImage(node: MediaNode, fallbackAlt: string): HeroImage | null {
  if (!node?.sourceUrl || !node.mediaDetails?.width || !node.mediaDetails.height) {
    return null;
  }
  return {
    src: wordpressMediaSrc(node.sourceUrl),
    // TODO: real alt text in WP Media Library before launch.
    alt: node.altText?.trim() || fallbackAlt,
    width: node.mediaDetails.width,
    height: node.mediaDetails.height,
  };
}

export async function getProductSlugs(): Promise<Array<{ slug: string }>> {
  try {
    const data = await fetchGraphQL<ListProductSlugsResponse>(LIST_PRODUCT_SLUGS_QUERY);
    return (data.products?.nodes ?? [])
      .map((node) => node?.slug?.trim() ?? "")
      .filter(Boolean)
      .map((slug) => ({ slug }));
  } catch (error) {
    console.error("Failed to list product slugs from WordPress:", error);
    return [];
  }
}

export async function getProductPage(slug: string): Promise<ProductPageData | null> {
  try {
    const data = await fetchGraphQL<ProductPageResponse>(PRODUCT_PAGE_QUERY, { slug });
    const product = data.product;
    if (!product?.title?.trim()) return null;

    const title = product.title.trim();
    const content = product.productPageContent;

    const hero: ProductHeroData = {
      title,
      tagline: content?.heroTagline?.trim() || null,
      cta: mapCta(content?.heroCta),
      image: mapImage(product.featuredImage?.node ?? null, `${title} product`),
    };

    const paragraphs = (content?.introDescription ?? [])
      .map((item) => item.paragraph?.trim() ?? "")
      .filter(Boolean);
    const introImage = mapImage(content?.introImage?.node ?? null, `${title} in use`);
    const introTagline = content?.introTagline?.trim() || null;
    const introCta = mapCta(content?.introCta);

    const intro: ProductIntroData | null =
      introImage || introTagline || paragraphs.length > 0 || introCta
        ? {
            title,
            tagline: introTagline,
            paragraphs,
            cta: introCta,
            image: introImage,
          }
        : null;

    const headingLineStart = content?.headingLineStart?.trim() || "";
    // WP field name is intentionally misspelled as headingHightlight.
    const headingHighlight = content?.headingHightlight?.trim() || "";
    const features = (content?.features ?? [])
      .map((feature) => {
        if (!feature) return null;
        const featureTitle = feature.title ? cleanText(feature.title) : "";
        const featureParagraphs = feature.description
          ? splitDescription(feature.description)
          : [];
        if (!featureTitle && featureParagraphs.length === 0 && !feature.icon?.node?.sourceUrl) {
          return null;
        }
        return {
          title: featureTitle,
          paragraphs: featureParagraphs,
          icon: mapImage(feature.icon?.node ?? null, `${featureTitle || "Feature"} icon`),
        } satisfies ProductFeature;
      })
      .filter((feature): feature is ProductFeature => feature !== null);

    const featureGrid: ProductFeatureGridData | null =
      features.length > 0 || headingLineStart || headingHighlight
        ? {
            headingLineStart: headingLineStart || "Built to",
            headingHighlight: headingHighlight || "Deliver Results",
            features,
          }
        : null;

    const highlights = (content?.highlights ?? [])
      .map((row) => {
        if (!row) return null;
        const headingLine1 = row.headingLine1 ? cleanText(row.headingLine1) : "";
        const headingLine2 = row.headingLine2 ? cleanText(row.headingLine2) : "";
        const paragraphs = (row.description ?? [])
          .map((item) => item.paragraph?.trim() ?? "")
          .filter(Boolean);
        const image = mapImage(
          row.image?.node ?? null,
          `${headingLine1} ${headingLine2}`.trim() || `${title} highlight`,
        );
        if (!headingLine1 && !headingLine2 && paragraphs.length === 0 && !image) {
          return null;
        }

        const highlightedRaw = firstSelect(row.highlightedLine);
        const positionRaw = firstSelect(row.imagePosition);

        return {
          headingLine1,
          headingLine2,
          highlightedLine: highlightedRaw === "line_2" ? "line_2" : "line_1",
          imagePosition: positionRaw === "left" ? "left" : "right",
          paragraphs,
          image,
        } satisfies ProductHighlight;
      })
      .filter((row): row is ProductHighlight => row !== null);

    const highlightsData: ProductHighlightsData | null =
      highlights.length > 0 ? { highlights } : null;

    const parametersHeadingStart = content?.parametersHeadingStart?.trim() || "";
    const parametersHeadingHighlight = content?.parametersHeadingHighlight?.trim() || "";
    const parametersImage = mapImage(
      content?.parametersImage?.node ?? null,
      `${title} parameters`,
    );
    // ACF enforces exactly 6 rows — take the first 6 populated entries.
    const parameters = (content?.parameters ?? [])
      .map((item) => {
        if (!item) return null;
        const itemTitle = item.title ? cleanText(item.title) : "";
        const description = item.description ? cleanText(item.description) : "";
        // note is null when unused — only treat truthy strings as present.
        const note = item.note ? cleanText(item.note) : null;
        if (!itemTitle && !description && !note) return null;
        return {
          title: itemTitle,
          description,
          note: note || null,
        } satisfies ProductParameter;
      })
      .filter((item): item is ProductParameter => item !== null)
      .slice(0, 6);

    const parametersData: ProductParametersData | null =
      parameters.length > 0 ||
      parametersHeadingStart ||
      parametersHeadingHighlight ||
      parametersImage
        ? {
            headingStart: parametersHeadingStart || "Comprehensive",
            headingHighlight: parametersHeadingHighlight || "parameters",
            image: parametersImage,
            parameters,
          }
        : null;

    const healthCornerHeadingStart = content?.healthCornerHeadingStart?.trim() || "";
    const healthCornerHeadingBold = content?.healthCornerHeadingBold?.trim() || "";
    const healthCornerParagraphs = content?.healthCornerDescription
      ? splitDescription(content.healthCornerDescription)
      : [];
    const healthCornerImage = mapImage(
      content?.healthCornerImage?.node ?? null,
      `${title} Health Corner`,
    );
    const healthCornerImagePositionRaw = firstSelect(content?.health_corner_image_position);

    const healthCorner: ProductHealthCornerData | null =
      healthCornerImage ||
      healthCornerHeadingStart ||
      healthCornerHeadingBold ||
      healthCornerParagraphs.length > 0
        ? {
            headingStart: healthCornerHeadingStart,
            headingBold: healthCornerHeadingBold,
            paragraphs: healthCornerParagraphs,
            image: healthCornerImage,
            imagePosition:
              healthCornerImagePositionRaw === "right" ? "right" : "left",
          }
        : null;

    // Trim carefully — WP often stores a trailing space/nbsp on the start fragment.
    const resultSheetHeadingStart =
      content?.resultsheet_heading_start?.replace(/\u00a0/g, " ").trim() || "";
    const resultSheetHeadingHighlight =
      content?.resultsheet_heading_highlight?.replace(/\u00a0/g, " ").trim() || "";
    const resultSheetParagraphs = (content?.resultsheet_description ?? [])
      .map((item) => item.paragraph?.replace(/\u00a0/g, " ").trim() ?? "")
      .filter(Boolean);
    const resultSheetImage = mapImage(
      content?.resultsheet_image?.node ?? null,
      `${title} Result Sheet`,
    );
    const resultSheetCta = mapCta(content?.resultsheet_cta);

    const resultSheet: ProductResultSheetData | null =
      resultSheetImage ||
      resultSheetHeadingStart ||
      resultSheetHeadingHighlight ||
      resultSheetParagraphs.length > 0 ||
      resultSheetCta
        ? {
            headingStart: resultSheetHeadingStart,
            headingHighlight: resultSheetHeadingHighlight,
            paragraphs: resultSheetParagraphs,
            image: resultSheetImage,
            cta: resultSheetCta,
          }
        : null;

    const gatedHeadingLine1 = content?.gatedHeadingLine1?.trim() || "";
    const gatedHeadingHighlight = content?.gatedHeadingHighlight?.trim() || "";
    const gatedFormId = content?.gravityFormId;
    const gatedGravityForm =
      typeof gatedFormId === "number" && gatedFormId > 0
        ? await getGravityForm(gatedFormId)
        : null;

    const gatedForm: ProductGatedFormData | null =
      gatedGravityForm && (gatedHeadingLine1 || gatedHeadingHighlight)
        ? {
            headingLine1: gatedHeadingLine1 || "Get in",
            headingHighlight: gatedHeadingHighlight || "touch",
            form: gatedGravityForm,
          }
        : gatedGravityForm
          ? {
              headingLine1: "Get in",
              headingHighlight: "touch",
              form: gatedGravityForm,
            }
          : null;

    return {
      hero,
      intro,
      features: featureGrid,
      highlights: highlightsData,
      parameters: parametersData,
      healthCorner,
      resultSheet,
      gatedForm,
    };
  } catch (error) {
    console.error(`Failed to load product page for "${slug}":`, error);
    return null;
  }
}
