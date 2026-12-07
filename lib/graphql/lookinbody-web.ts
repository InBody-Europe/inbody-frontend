import { mapTermSlugs, type AcfTaxonomyEdgesField } from "@/lib/graphql/acf";
import { fetchGraphQL } from "@/lib/graphql/client";
import type { HeroCta } from "@/lib/graphql/homepage";
import { normalizeOEmbed } from "@/lib/oembed-video";
import {
  cleanText,
  joinHeadingParts,
  mapHeadingParts,
  parseTextBlocks,
  splitParagraphs,
  type HeadingParts,
  type TextBlock,
} from "@/lib/text";
import { wordpressMediaSrc } from "@/lib/wordpress";

const LOOKINBODY_WEB_PAGE_QUERY = /* GraphQL */ `
  query GetLookinbodyWebPage {
    page(id: "/lookinbody-web/", idType: URI) {
      title
      lookinbodyWebPageContent {
        lbw_hero_heading_start
        lbw_hero_heading_highlight
        lbw_hero_heading_end
        lwb_hero_image {
          node {
            sourceUrl
            altText
          }
        }
        lbw_hero_cta_primary {
          url
          title
          target
        }
        heroCtaSecondary {
          url
          title
          target
        }
        lbwIntroMediaType
        lbw_intro_image {
          node {
            sourceUrl
            altText
          }
        }
        lbw_intro_video
        lbw_intro_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        introHeadingStart
        lbw_intro_heading_highlight
        lbw_intro_heading_end
        introParagraphs
        lbw_intro_cta {
          url
          title
          target
        }
        lbw_cards_heading_start
        lbw_cards_heading_highlight
        lbw_cards_heading_end
        lbw_cards {
          icon {
            node {
              sourceUrl
              altText
            }
          }
          title
          description
        }
        lbw_slider_1_slides {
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
          ctaSecondaty {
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
        lbw_slider_2_slides {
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
          ctaSecondary {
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
          badgesImage {
            node {
              sourceUrl
              altText
            }
          }
        }
        testimonial_categories {
          edges {
            node {
              id
              slug
              name
            }
          }
        }
        lbw_heading_line
        lbw_heading_highlight
        lbw_gravity_form_id
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
} | null;

type AcfLink = {
  url: string | null;
  title: string | null;
  target: string | null;
} | null;

type LookinbodyWebPageContent = {
  lbw_hero_heading_start: string | null;
  lbw_hero_heading_highlight: string | null;
  lbw_hero_heading_end: string | null;
  lwb_hero_image: { node: MediaNode } | null;
  lbw_hero_cta_primary: AcfLink;
  heroCtaSecondary: AcfLink;
  lbwIntroMediaType: string[] | string | null;
  lbw_intro_image: { node: MediaNode } | null;
  lbw_intro_video: string | null;
  lbw_intro_background_asset: { node: MediaNode } | null;
  introHeadingStart: string | null;
  lbw_intro_heading_highlight: string | null;
  lbw_intro_heading_end: string | null;
  introParagraphs: string | null;
  lbw_intro_cta: AcfLink;
  lbw_cards_heading_start: string | null;
  lbw_cards_heading_highlight: string | null;
  lbw_cards_heading_end: string | null;
  lbw_cards: Array<{
    icon: { node: MediaNode } | null;
    title: string | null;
    description: string | null;
  } | null> | null;
  lbw_slider_1_slides: Array<{
    headingStart: string | null;
    headingHighlight: string | null;
    headingEnd: string | null;
    subheading: string | null;
    paragraphs: string | null;
    cta: AcfLink;
    ctaSecondaty: AcfLink;
    image: { node: MediaNode } | null;
  } | null> | null;
  lbw_slider_2_slides: Array<{
    headingStart: string | null;
    headingHighlight: string | null;
    headingEnd: string | null;
    subheading: string | null;
    paragraphs: string | null;
    cta: AcfLink;
    ctaSecondary: AcfLink;
    image: { node: MediaNode } | null;
    badgesImage: { node: MediaNode } | null;
  } | null> | null;
  testimonial_categories: AcfTaxonomyEdgesField;
  lbw_heading_line: string | null;
  lbw_heading_highlight: string | null;
  lbw_gravity_form_id: number | null;
};

type LookinbodyWebPageResponse = {
  page: {
    title: string | null;
    lookinbodyWebPageContent: LookinbodyWebPageContent | null;
  } | null;
};

export type LookinbodyWebMedia = {
  src: string;
  alt: string;
};

export type LookinbodyWebHeroData = {
  heading: HeadingParts;
  image: LookinbodyWebMedia | null;
  primaryCta: HeroCta | null;
  secondaryCta: HeroCta | null;
};

export type LookinbodyWebIntroMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; embed: string };

export type LookinbodyWebIntroData = {
  media: LookinbodyWebIntroMedia | null;
  background: LookinbodyWebMedia | null;
  heading: HeadingParts;
  paragraphs: string[];
  cta: HeroCta | null;
};

export type LookinbodyWebImpactCard = {
  icon: { src: string; alt: string } | null;
  title: string;
  description: string;
};

export type LookinbodyWebCardsData = {
  heading: HeadingParts;
  cards: LookinbodyWebImpactCard[];
};

export type LookinbodyWebSliderSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  paragraphs: string[];
  blocks?: TextBlock[];
  cta: HeroCta | null;
  buttons: Array<
    HeroCta & { variant: "primary" | "secondary" | "ghost" }
  >;
  image: LookinbodyWebMedia | null;
  badgesImage?: LookinbodyWebMedia | null;
};

export type LookinbodyWebContactFormData = {
  headingLine: string;
  headingHighlight: string;
  formId: number;
};

export type LookinbodyWebPageData = {
  title: string;
  hero: LookinbodyWebHeroData | null;
  intro: LookinbodyWebIntroData | null;
  cards: LookinbodyWebCardsData | null;
  slider1: LookinbodyWebSliderSlide[];
  slider2: LookinbodyWebSliderSlide[];
  /** Testimonial taxonomy term slugs from ACF (e.g. lookinbody-web). */
  testimonialCategories: string[];
  contactForm: LookinbodyWebContactFormData | null;
};

function firstSelect(value: string[] | string | null | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function mapMedia(node: MediaNode): LookinbodyWebMedia | null {
  if (!node?.sourceUrl) return null;
  return {
    src: wordpressMediaSrc(node.sourceUrl),
    alt: node.altText?.trim() ?? "",
  };
}

function mapCta(cta: AcfLink): HeroCta | null {
  const title = cta?.title?.trim();
  const url = cta?.url?.trim();
  if (!title || !url) return null;

  return {
    title: cleanText(title),
    url,
    target: cta?.target?.trim() || undefined,
  };
}

function hasHeading(parts: HeadingParts) {
  return Boolean(parts.start || parts.highlight || parts.end);
}

function mapHero(
  content: LookinbodyWebPageContent | null,
): LookinbodyWebHeroData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.lbw_hero_heading_start,
    content.lbw_hero_heading_highlight,
    content.lbw_hero_heading_end,
  );
  const imageNode = content.lwb_hero_image?.node;
  const image = imageNode?.sourceUrl
    ? {
        src: wordpressMediaSrc(imageNode.sourceUrl),
        alt: imageNode.altText?.trim() || "Lookin'Body Web on a laptop",
      }
    : null;
  const primaryCta = mapCta(content.lbw_hero_cta_primary);
  const secondaryCta = mapCta(content.heroCtaSecondary);

  if (
    !joinHeadingParts(heading) &&
    !image &&
    !primaryCta &&
    !secondaryCta
  ) {
    return null;
  }

  return { heading, image, primaryCta, secondaryCta };
}

function mapIntroMedia(
  content: LookinbodyWebPageContent,
): LookinbodyWebIntroMedia | null {
  const mediaType = firstSelect(content.lbwIntroMediaType);

  if (mediaType === "image") {
    const sourceUrl = content.lbw_intro_image?.node?.sourceUrl;
    if (!sourceUrl) return null;
    return {
      type: "image",
      src: wordpressMediaSrc(sourceUrl),
      alt: content.lbw_intro_image?.node?.altText?.trim() ?? "",
    };
  }

  if (mediaType === "video") {
    const embed = content.lbw_intro_video?.trim() ?? "";
    if (!embed || !normalizeOEmbed(embed)) return null;
    return { type: "video", embed };
  }

  return null;
}

function mapIntro(
  content: LookinbodyWebPageContent | null,
): LookinbodyWebIntroData | null {
  if (!content) return null;

  const heading = mapHeadingParts(
    content.introHeadingStart,
    content.lbw_intro_heading_highlight,
    content.lbw_intro_heading_end,
  );
  const paragraphs = splitParagraphs(content.introParagraphs);
  if (!hasHeading(heading) && paragraphs.length === 0) return null;

  return {
    media: mapIntroMedia(content),
    background: mapMedia(content.lbw_intro_background_asset?.node ?? null),
    heading,
    paragraphs,
    cta: mapCta(content.lbw_intro_cta),
  };
}

function mapCards(
  content: LookinbodyWebPageContent | null,
): LookinbodyWebCardsData | null {
  if (!content) return null;

  // TODO(content): confirm all 5 icons are white; cards 2 and 5 are borrowed icons.
  const cards = (content.lbw_cards ?? [])
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .map((row) => {
      let title = row.title?.trim() ? cleanText(row.title) : "";
      // Force wrap so this title fills the 2-line title slot like the others.
      if (title === "Data tracking") title = "Data\ntracking";
      const description = row.description?.trim()
        ? cleanText(
            row.description.replace(/\r\n|\n|\r/g, " ").replace(/\s+/g, " "),
          )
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
      content.lbw_cards_heading_start,
      content.lbw_cards_heading_highlight,
      content.lbw_cards_heading_end,
    ),
    cards,
  };
}

type RawLbwSlide = {
  headingStart: string | null;
  headingHighlight: string | null;
  headingEnd: string | null;
  subheading: string | null;
  paragraphs: string | null;
  cta: AcfLink;
  image: { node: MediaNode } | null;
  badgesImage?: { node: MediaNode } | null;
  /** Slider 1 WP typo. */
  ctaSecondaty?: AcfLink;
  /** Slider 2 correct spelling. */
  ctaSecondary?: AcfLink;
};

/** Shared slide normaliser for lbw_slider_1 / lbw_slider_2 (mirrors BC mapSliderSlides). */
function mapLbwSlides(
  rows: Array<RawLbwSlide | null> | null | undefined,
  options: { parseBlocks?: boolean } = {},
): LookinbodyWebSliderSlide[] {
  const slides: LookinbodyWebSliderSlide[] = [];

  for (const row of rows ?? []) {
    if (!row) continue;

    const heading = mapHeadingParts(
      row.headingStart,
      row.headingHighlight,
      row.headingEnd,
    );
    const subheading = row.subheading?.trim()
      ? cleanText(row.subheading)
      : null;
    const blocks = options.parseBlocks
      ? parseTextBlocks(row.paragraphs)
      : undefined;
    const paragraphs = options.parseBlocks
      ? []
      : splitParagraphs(row.paragraphs);
    const cta = mapCta(row.cta);
    // Slider 1 uses the WP typo `ctaSecondaty`; slider 2 uses `ctaSecondary`.
    const ctaSecondary = mapCta(row.ctaSecondary ?? row.ctaSecondaty ?? null);
    const image = mapMedia(row.image?.node ?? null);
    const badgesImage = row.badgesImage
      ? mapMedia(row.badgesImage.node ?? null)
      : null;

    // Primary field → primary button; secondary field → secondary button.
    const buttons: LookinbodyWebSliderSlide["buttons"] = [];
    if (cta) buttons.push({ ...cta, variant: "primary" });
    if (ctaSecondary) buttons.push({ ...ctaSecondary, variant: "secondary" });

    const hasBody =
      (blocks && blocks.length > 0) || paragraphs.length > 0;

    if (
      !hasHeading(heading) &&
      !subheading &&
      !hasBody &&
      buttons.length === 0 &&
      !image &&
      !badgesImage
    ) {
      continue;
    }

    slides.push({
      headingStart: heading.start,
      headingHighlight: heading.highlight,
      headingEnd: heading.end,
      subheading,
      paragraphs,
      blocks,
      cta: null,
      buttons,
      image,
      badgesImage,
    });
  }

  return slides;
}

function mapContactForm(
  content: LookinbodyWebPageContent | null,
): LookinbodyWebContactFormData | null {
  if (!content) return null;

  const formId = content.lbw_gravity_form_id;
  if (typeof formId !== "number" || formId <= 0) return null;

  const headingLine = content.lbw_heading_line?.trim() || "";
  const headingHighlight = content.lbw_heading_highlight?.trim() || "";
  if (!headingLine && !headingHighlight) return null;

  return {
    headingLine: headingLine || "Get in",
    headingHighlight: headingHighlight || "touch",
    formId,
  };
}

export async function getLookinbodyWebPage(): Promise<LookinbodyWebPageData | null> {
  try {
    const data = await fetchGraphQL<LookinbodyWebPageResponse>(
      LOOKINBODY_WEB_PAGE_QUERY,
    );
    const page = data.page;
    if (!page?.title?.trim()) return null;

    const content = page.lookinbodyWebPageContent;

    return {
      title: cleanText(page.title),
      hero: mapHero(content),
      intro: mapIntro(content),
      cards: mapCards(content),
      slider1: mapLbwSlides(content?.lbw_slider_1_slides),
      slider2: mapLbwSlides(content?.lbw_slider_2_slides, { parseBlocks: true }),
      testimonialCategories: mapTermSlugs(content?.testimonial_categories),
      contactForm: mapContactForm(content),
    };
  } catch (error) {
    console.error("Failed to load Lookin'Body Web page from WordPress:", error);
    return null;
  }
}
