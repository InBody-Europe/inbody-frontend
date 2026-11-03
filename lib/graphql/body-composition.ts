import { fetchGraphQL } from "@/lib/graphql/client";
import {
  normalizeModelCta,
  type ModelCtaBlockData,
} from "@/lib/graphql/model-cta";
import { normalizeOEmbed } from "@/lib/oembed-video";
import {
  cleanText,
  mapHeadingParts,
  splitLines,
  splitParagraphs,
  type HeadingParts,
} from "@/lib/text";
import { wordpressMediaSrc } from "@/lib/wordpress";

const BODY_COMPOSITION_PAGE_QUERY = /* GraphQL */ `
  query GetBodyCompositionPage {
    page(id: "/body-composition/", idType: URI) {
      title
      bodyCompositionPageContent {
        bc_hero_heading_start
        bc_hero_heading_highlight
        bc_hero_heading_end
        bc_hero_image {
          node {
            sourceUrl
            altText
          }
        }
        bc_hero_hotspots {
          label
          value
          positionX
          positionY
          whiteText
        }
        bc_intro_media_type
        bc_intro_image {
          node {
            sourceUrl
            altText
          }
        }
        bc_intro_video
        bc_intro_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        bc_intro_heading_start
        bc_intro_heading_highlight
        bc_intro_heading_end
        bc_intro_paragraphs
        bc_intro_cta {
          url
          title
          target
        }
        bc_slider_1_slides {
          headingStart
          headingHighlight
          headingEnd
          subheading
          paragraphs
          cta {
            url
            title
            target
          }
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
        bc_muscle_image {
          node {
            sourceUrl
            altText
          }
        }
        bc_muscle_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        bc_muscle_heading_start
        bc_muscle_heading_highlight
        bc_muscle_heading_end
        bcMuscleParagraphs
        bc_muscle_cta {
          url
          title
          target
        }
        bc_cards_heading_start
        bc_cards_heading_highlight
        bc_cards_heading_end
        bc_cards {
          icon {
            node {
              sourceUrl
              altText
            }
          }
          title
          description
        }
        bc_slider_2_slides {
          headingStart
          headingHighlight
          headingEnd
          subheading
          paragraphs
          cta {
            url
            title
            target
          }
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
        bc_risks_heading_start
        bc_risks_heading_highlight
        bc_risks_heading_end
        bc_risks_intro
        bc_risks_columns {
          title
          items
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
        bc_device_cta_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        bc_blogs_heading_start
        bc_blogs_heading_highlight
        bc_blogs_heading_end
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
} | null;

type BodyCompositionPageResponse = {
  page: {
    title: string | null;
    bodyCompositionPageContent: {
      bc_hero_heading_start: string | null;
      bc_hero_heading_highlight: string | null;
      bc_hero_heading_end: string | null;
      bc_hero_image: { node: MediaNode } | null;
      bc_hero_hotspots: Array<{
        label: string | null;
        value: string | null;
        positionX: number | string | null;
        positionY: number | string | null;
        whiteText: boolean | null;
      } | null> | null;
      bc_intro_media_type: string[] | string | null;
      bc_intro_image: { node: MediaNode } | null;
      bc_intro_video: string | null;
      bc_intro_background_asset: { node: MediaNode } | null;
      bc_intro_heading_start: string | null;
      bc_intro_heading_highlight: string | null;
      bc_intro_heading_end: string | null;
      bc_intro_paragraphs: string | null;
      bc_intro_cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      bc_slider_1_slides: Array<{
        headingStart: string | null;
        headingHighlight: string | null;
        headingEnd: string | null;
        subheading: string | null;
        paragraphs: string | null;
        cta: {
          url: string | null;
          title: string | null;
          target: string | null;
        } | null;
        image: { node: MediaNode } | null;
      } | null> | null;
      bc_muscle_image: { node: MediaNode } | null;
      bc_muscle_background_asset: { node: MediaNode } | null;
      bc_muscle_heading_start: string | null;
      bc_muscle_heading_highlight: string | null;
      bc_muscle_heading_end: string | null;
      bcMuscleParagraphs: string | null;
      bc_muscle_cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      bc_cards_heading_start: string | null;
      bc_cards_heading_highlight: string | null;
      bc_cards_heading_end: string | null;
      bc_cards: Array<{
        icon: { node: MediaNode } | null;
        title: string | null;
        description: string | null;
      } | null> | null;
      bc_slider_2_slides: Array<{
        headingStart: string | null;
        headingHighlight: string | null;
        headingEnd: string | null;
        subheading: string | null;
        paragraphs: string | null;
        cta: {
          url: string | null;
          title: string | null;
          target: string | null;
        } | null;
        image: { node: MediaNode } | null;
      } | null> | null;
      bc_risks_heading_start: string | null;
      bc_risks_heading_highlight: string | null;
      bc_risks_heading_end: string | null;
      bc_risks_intro: string | null;
      bc_risks_columns: Array<{
        title: string | null;
        items: string | null;
      } | null> | null;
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
      bc_device_cta_background_asset: { node: MediaNode } | null;
      bc_blogs_heading_start: string | null;
      bc_blogs_heading_highlight: string | null;
      bc_blogs_heading_end: string | null;
    } | null;
  } | null;
};

type RawSliderSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  paragraphs: string | null;
  cta: {
    url: string | null;
    title: string | null;
    target: string | null;
  } | null;
  image: { node: MediaNode } | null;
};

export type BodyCompositionMedia = {
  src: string;
  alt: string;
};

export type BodyCompositionHotspot = {
  label: string;
  value: string;
  positionX: number;
  positionY: number;
  whiteText: boolean;
};

export type BodyCompositionHeroData = {
  heading: HeadingParts;
  image: BodyCompositionMedia | null;
  hotspots: BodyCompositionHotspot[];
};

export type BodyCompositionIntroMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; embed: string };

export type BodyCompositionIntroCta = {
  url: string;
  title: string;
  target?: string;
};

export type BodyCompositionIntroData = {
  media: BodyCompositionIntroMedia | null;
  background: BodyCompositionMedia | null;
  heading: HeadingParts;
  paragraphs: string[];
  // TODO: bc_intro_cta ("Body Composition 101") link target still to be decided in WP
  cta: BodyCompositionIntroCta | null;
};

export type BodyCompositionSliderSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  paragraphs: string[];
  cta: BodyCompositionIntroCta | null;
  image: BodyCompositionMedia | null;
};

export type BodyCompositionMuscleData = {
  image: BodyCompositionMedia | null;
  background: BodyCompositionMedia | null;
  heading: HeadingParts;
  paragraphs: string[];
  // TODO: bc_muscle_cta ("'Skinny Fat' 101") link target still to be set in WP; the last
  // paragraph refers to this button.
  cta: BodyCompositionIntroCta | null;
};

export type BodyCompositionImpactCard = {
  icon: { src: string; alt: string } | null;
  title: string;
  description: string;
};

export type BodyCompositionCardsData = {
  heading: HeadingParts;
  // TODO(content): icons are placeholders borrowed from Geriatrics (cards 1 and 4 share one) –
  // replace in WP with the Figma icons.
  cards: BodyCompositionImpactCard[];
};

export type BodyCompositionRisksColumn = {
  title: string;
  items: string[];
};

export type BodyCompositionRisksData = {
  heading: HeadingParts;
  intro: string[];
  columns: BodyCompositionRisksColumn[];
};

export type BodyCompositionDeviceCtaData = ModelCtaBlockData & {
  background: { src: string; alt: string } | null;
};

export type BodyCompositionPageData = {
  title: string;
  hero: BodyCompositionHeroData | null;
  intro: BodyCompositionIntroData | null;
  slider1: BodyCompositionSliderSlide[];
  muscle: BodyCompositionMuscleData | null;
  cards: BodyCompositionCardsData | null;
  slider2: BodyCompositionSliderSlide[];
  risks: BodyCompositionRisksData | null;
  deviceCta: BodyCompositionDeviceCtaData | null;
  blogsHeading: HeadingParts;
};

function mapMedia(node: MediaNode): BodyCompositionMedia | null {
  if (!node?.sourceUrl) return null;
  return {
    src: wordpressMediaSrc(node.sourceUrl),
    alt: node.altText ?? "",
  };
}

function firstSelect(value: string[] | string | null | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function toPercent(value: number | string | null | undefined): number | null {
  if (value == null || value === "") return null;
  const n = typeof value === "number" ? value : Number.parseFloat(String(value));
  if (!Number.isFinite(n)) return null;
  return Math.min(100, Math.max(0, n));
}

function hasHeading(parts: HeadingParts) {
  return Boolean(parts.start || parts.highlight || parts.end);
}

function mapCta(
  cta: {
    url: string | null;
    title: string | null;
    target: string | null;
  } | null | undefined,
): BodyCompositionIntroCta | null {
  const title = cta?.title?.trim();
  const url = cta?.url?.trim();
  if (!title || !url) return null;

  return {
    title: cleanText(title),
    url,
    target: cta?.target?.trim() || undefined,
  };
}

function mapIntroMedia(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionIntroMedia | null {
  if (!content) return null;

  const mediaType = firstSelect(content.bc_intro_media_type);

  if (mediaType === "image") {
    const sourceUrl = content.bc_intro_image?.node?.sourceUrl;
    if (!sourceUrl) return null;
    return {
      type: "image",
      src: wordpressMediaSrc(sourceUrl),
      alt: content.bc_intro_image?.node?.altText?.trim() ?? "",
    };
  }

  if (mediaType === "video") {
    const embed = content.bc_intro_video?.trim() ?? "";
    if (!embed || !normalizeOEmbed(embed)) return null;
    return { type: "video", embed };
  }

  return null;
}

function mapHero(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionHeroData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.bc_hero_heading_start,
    content.bc_hero_heading_highlight,
    content.bc_hero_heading_end,
  );
  const image = mapMedia(content.bc_hero_image?.node ?? null);
  const hotspots = (content.bc_hero_hotspots ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      const positionX = toPercent(row.positionX);
      const positionY = toPercent(row.positionY);
      if (positionX == null || positionY == null) return null;

      return {
        label: row.label?.trim() ? cleanText(row.label) : "",
        value: row.value?.trim() ? cleanText(row.value) : "",
        positionX,
        positionY,
        whiteText: Boolean(row.whiteText),
      };
    })
    .filter((row): row is BodyCompositionHotspot => Boolean(row));

  if (!hasHeading(heading) && !image && hotspots.length === 0) return null;

  return { heading, image, hotspots };
}

function mapIntro(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionIntroData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.bc_intro_heading_start,
    content.bc_intro_heading_highlight,
    content.bc_intro_heading_end,
  );
  const paragraphs = splitParagraphs(content.bc_intro_paragraphs);
  if (!hasHeading(heading) && paragraphs.length === 0) return null;

  return {
    media: mapIntroMedia(content),
    background: mapMedia(content.bc_intro_background_asset?.node ?? null),
    heading,
    paragraphs,
    // TODO: bc_intro_cta ("Body Composition 101") link target still to be decided in WP
    cta: mapCta(content.bc_intro_cta),
  };
}

/** Shared normaliser for bc_slider_1_slides / bc_slider_2_slides. */
function mapSliderSlides(
  rows: Array<RawSliderSlide | null> | null | undefined,
): BodyCompositionSliderSlide[] {
  return (rows ?? [])
    .filter((row): row is RawSliderSlide => Boolean(row))
    .map((row) => {
      const heading = mapHeadingParts(
        row.headingStart,
        row.headingHighlight,
        row.headingEnd,
      );
      const subheading = row.subheading?.trim()
        ? cleanText(row.subheading)
        : null;
      const paragraphs = splitParagraphs(row.paragraphs);
      const cta = mapCta(row.cta);
      const image = mapMedia(row.image?.node ?? null);

      if (
        !hasHeading(heading) &&
        !subheading &&
        paragraphs.length === 0 &&
        !cta &&
        !image
      ) {
        return null;
      }

      return {
        headingStart: heading.start,
        headingHighlight: heading.highlight,
        headingEnd: heading.end,
        subheading,
        paragraphs,
        cta,
        image,
      };
    })
    .filter((row): row is BodyCompositionSliderSlide => Boolean(row));
}

function mapMuscle(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionMuscleData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.bc_muscle_heading_start,
    content.bc_muscle_heading_highlight,
    content.bc_muscle_heading_end,
  );
  const paragraphs = splitParagraphs(content.bcMuscleParagraphs);
  if (!hasHeading(heading) && paragraphs.length === 0) return null;

  return {
    image: mapMedia(content.bc_muscle_image?.node ?? null),
    background: mapMedia(content.bc_muscle_background_asset?.node ?? null),
    heading,
    paragraphs,
    // TODO: bc_muscle_cta ("'Skinny Fat' 101") link target still to be set in WP; the last
    // paragraph refers to this button.
    cta: mapCta(content.bc_muscle_cta),
  };
}

function mapCards(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionCardsData | null {
  if (!content) return null;

  // TODO(content): icons are placeholders borrowed from Geriatrics (cards 1 and 4 share one) –
  // replace in WP with the Figma icons.
  const cards = (content.bc_cards ?? [])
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
            alt: "",
          }
        : null;

      return { icon, title, description };
    })
    .filter((card) => card.title || card.description || card.icon);

  if (cards.length === 0) return null;

  return {
    heading: mapHeadingParts(
      content.bc_cards_heading_start,
      content.bc_cards_heading_highlight,
      content.bc_cards_heading_end,
    ),
    cards,
  };
}

function mapRisks(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionRisksData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.bc_risks_heading_start,
    content.bc_risks_heading_highlight,
    content.bc_risks_heading_end,
  );
  const intro = splitParagraphs(content.bc_risks_intro);
  const columns = (content.bc_risks_columns ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      const title = row.title?.trim() ? cleanText(row.title) : "";
      const items = splitLines(row.items);
      if (!title && items.length === 0) return null;
      return { title, items };
    })
    .filter((row): row is BodyCompositionRisksColumn => Boolean(row));

  if (!hasHeading(heading) && intro.length === 0 && columns.length === 0) {
    return null;
  }

  return { heading, intro, columns };
}

function mapDeviceCta(
  content: NonNullable<
    BodyCompositionPageResponse["page"]
  >["bodyCompositionPageContent"],
): BodyCompositionDeviceCtaData | null {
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
    // TODO: cta url is "#" – set the Book a Demo link in WP
    cta: content.cta,
    products: content.products,
  });

  if (!block || block.products.length === 0) return null;

  const backgroundNode = content.bc_device_cta_background_asset?.node;
  const background = backgroundNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(backgroundNode.sourceUrl),
        alt: backgroundNode.altText?.trim() ?? "",
      }
    : null;

  return { ...block, background };
}

export async function getBodyCompositionPage(): Promise<BodyCompositionPageData | null> {
  try {
    const data = await fetchGraphQL<BodyCompositionPageResponse>(
      BODY_COMPOSITION_PAGE_QUERY,
    );
    const page = data.page;
    if (!page?.title?.trim()) return null;

    const content = page.bodyCompositionPageContent;

    return {
      title: cleanText(page.title),
      hero: mapHero(content),
      intro: mapIntro(content),
      slider1: mapSliderSlides(content?.bc_slider_1_slides),
      muscle: mapMuscle(content),
      cards: mapCards(content),
      slider2: mapSliderSlides(content?.bc_slider_2_slides),
      risks: mapRisks(content),
      deviceCta: mapDeviceCta(content),
      blogsHeading: mapHeadingParts(
        content?.bc_blogs_heading_start,
        content?.bc_blogs_heading_highlight,
        content?.bc_blogs_heading_end,
      ),
    };
  } catch (error) {
    console.error("Failed to load Body Composition page from WordPress:", error);
    return null;
  }
}
