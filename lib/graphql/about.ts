import { fetchGraphQL } from "@/lib/graphql/client";
import {
  cleanText,
  mapHeadingParts,
  splitParagraphs,
  type HeadingParts,
} from "@/lib/text";
import { wordpressMediaSrc } from "@/lib/wordpress";

const ABOUT_PAGE_QUERY = /* GraphQL */ `
  query GetAboutPage {
    page(id: "/about-us/", idType: URI) {
      title
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      aboutPageContent {
        about_hero_heading_start
        about_hero_heading_highlight
        about_hero_heading_end
        about_intro_image {
          node {
            sourceUrl
            altText
          }
        }
        aboutIntroBackgroundAsset {
          node {
            sourceUrl
            altText
          }
        }
        about_intro_heading_start
        about_intro_heading_highlight
        about_intro_heading_end
        about_intro_paragraphs
        about_vision_mission_cards {
          icon {
            node {
              sourceUrl
              altText
            }
          }
          title
          description
        }
        about_values_heading_start
        about_values_heading_highlight
        about_values_heading_end
        about_values_cards {
          image {
            node {
              sourceUrl
              altText
            }
          }
          title
          description
        }
        about_ceo_heading_start
        about_ceo_heading_highlight
        about_ceo_heading_end
        about_ceo_paragraphs
        about_ceo_image {
          node {
            sourceUrl
            altText
          }
        }
        about_ceo_background_asset {
          node {
            sourceUrl
            altText
          }
        }
        about_timeline_heading_start
        about_timeline_heading_highlight
        about_timeline_heading_end
        about_timeline_events {
          period
          description
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
} | null;

type AboutPageResponse = {
  page: {
    title: string | null;
    featuredImage: { node: MediaNode } | null;
    aboutPageContent: {
      about_hero_heading_start: string | null;
      about_hero_heading_highlight: string | null;
      about_hero_heading_end: string | null;
      about_intro_image: { node: MediaNode } | null;
      aboutIntroBackgroundAsset: { node: MediaNode } | null;
      about_intro_heading_start: string | null;
      about_intro_heading_highlight: string | null;
      about_intro_heading_end: string | null;
      about_intro_paragraphs: string | null;
      about_vision_mission_cards: Array<{
        icon: { node: MediaNode } | null;
        title: string | null;
        description: string | null;
      } | null> | null;
      about_values_heading_start: string | null;
      about_values_heading_highlight: string | null;
      about_values_heading_end: string | null;
      about_values_cards: Array<{
        image: { node: MediaNode } | null;
        title: string | null;
        description: string | null;
      } | null> | null;
      about_ceo_heading_start: string | null;
      about_ceo_heading_highlight: string | null;
      about_ceo_heading_end: string | null;
      about_ceo_paragraphs: string | null;
      about_ceo_image: { node: MediaNode } | null;
      about_ceo_background_asset: { node: MediaNode } | null;
      about_timeline_heading_start: string | null;
      about_timeline_heading_highlight: string | null;
      about_timeline_heading_end: string | null;
      about_timeline_events: Array<{
        period: string | null;
        description: string | null;
        image: { node: MediaNode } | null;
      } | null> | null;
    } | null;
  } | null;
};

export type AboutMedia = {
  src: string;
  alt: string;
};

export type AboutVisionMissionCard = {
  icon: AboutMedia | null;
  title: string;
  description: string;
};

export type AboutValuesCard = {
  image: AboutMedia | null;
  title: string;
  description: string;
};

export type AboutTimelineEvent = {
  period: string;
  paragraphs: string[];
  image: AboutMedia | null;
};

export type AboutPageData = {
  title: string;
  hero: {
    heading: HeadingParts;
    image: AboutMedia | null;
  };
  intro: {
    heading: HeadingParts;
    paragraphs: string[];
    image: AboutMedia | null;
    background: AboutMedia | null;
  } | null;
  visionMission: AboutVisionMissionCard[] | null;
  values: {
    heading: HeadingParts;
    cards: AboutValuesCard[];
  } | null;
  ceo: {
    heading: HeadingParts;
    paragraphs: string[];
    image: AboutMedia | null;
    background: AboutMedia | null;
  } | null;
  timeline: {
    heading: HeadingParts;
    events: AboutTimelineEvent[];
  } | null;
};

function mapMedia(node: MediaNode): AboutMedia | null {
  if (!node?.sourceUrl) return null;
  return {
    src: wordpressMediaSrc(node.sourceUrl),
    // Known site-wide gap: altText is often empty — pass through as-is.
    alt: node.altText ?? "",
  };
}

function hasHeading(parts: HeadingParts) {
  return Boolean(parts.start || parts.highlight || parts.end);
}

export async function getAboutPage(): Promise<AboutPageData | null> {
  try {
    const data = await fetchGraphQL<AboutPageResponse>(ABOUT_PAGE_QUERY);
    const page = data.page;
    if (!page?.title?.trim()) return null;

    const content = page.aboutPageContent;
    const heroHeading = mapHeadingParts(
      content?.about_hero_heading_start,
      content?.about_hero_heading_highlight,
      content?.about_hero_heading_end,
    );

    const introHeading = mapHeadingParts(
      content?.about_intro_heading_start,
      content?.about_intro_heading_highlight,
      content?.about_intro_heading_end,
    );
    const introParagraphs = splitParagraphs(content?.about_intro_paragraphs);
    const introImage = mapMedia(content?.about_intro_image?.node ?? null);
    const introBackground = mapMedia(
      content?.aboutIntroBackgroundAsset?.node ?? null,
    );
    const intro =
      hasHeading(introHeading) ||
      introParagraphs.length > 0 ||
      introImage ||
      introBackground
        ? {
            heading: introHeading,
            paragraphs: introParagraphs,
            image: introImage,
            background: introBackground,
          }
        : null;

    const visionMission = (content?.about_vision_mission_cards ?? [])
      .filter((row): row is NonNullable<typeof row> => Boolean(row))
      .map((row) => {
        const title = row.title?.trim() ? cleanText(row.title) : "";
        const description = row.description?.trim()
          ? cleanText(row.description.replace(/\r\n|\n|\r/g, " ").replace(/\s+/g, " "))
          : "";
        return {
          icon: mapMedia(row.icon?.node ?? null),
          title,
          description,
        };
      })
      .filter((card) => card.title || card.description || card.icon);

    const valuesHeading = mapHeadingParts(
      content?.about_values_heading_start,
      content?.about_values_heading_highlight,
      content?.about_values_heading_end,
    );
    const valuesCards = (content?.about_values_cards ?? [])
      .filter((row): row is NonNullable<typeof row> => Boolean(row))
      .map((row) => {
        const title = row.title?.trim() ? cleanText(row.title) : "";
        const description = row.description?.trim()
          ? cleanText(row.description.replace(/\r\n|\n|\r/g, " ").replace(/\s+/g, " "))
          : "";
        return {
          image: mapMedia(row.image?.node ?? null),
          title,
          description,
        };
      })
      .filter((card) => card.title || card.description || card.image);
    const values =
      hasHeading(valuesHeading) || valuesCards.length > 0
        ? { heading: valuesHeading, cards: valuesCards }
        : null;

    const ceoHeading = mapHeadingParts(
      content?.about_ceo_heading_start,
      content?.about_ceo_heading_highlight,
      content?.about_ceo_heading_end,
    );
    const ceoParagraphs = splitParagraphs(content?.about_ceo_paragraphs);
    const ceoImage = mapMedia(content?.about_ceo_image?.node ?? null);
    const ceoBackground = mapMedia(
      content?.about_ceo_background_asset?.node ?? null,
    );
    const ceo =
      hasHeading(ceoHeading) ||
      ceoParagraphs.length > 0 ||
      ceoImage ||
      ceoBackground
        ? {
            heading: ceoHeading,
            paragraphs: ceoParagraphs,
            image: ceoImage,
            background: ceoBackground,
          }
        : null;

    const timelineHeading = mapHeadingParts(
      content?.about_timeline_heading_start,
      content?.about_timeline_heading_highlight,
      content?.about_timeline_heading_end,
    );
    const timelineEvents = (content?.about_timeline_events ?? [])
      .filter((row): row is NonNullable<typeof row> => Boolean(row))
      .map((row) => {
        const period = row.period?.trim() ? cleanText(row.period) : "";
        const paragraphs = splitParagraphs(row.description);
        if (!period && paragraphs.length === 0 && !row.image?.node?.sourceUrl) {
          return null;
        }
        return {
          period,
          paragraphs,
          image: mapMedia(row.image?.node ?? null),
        };
      })
      .filter((event): event is AboutTimelineEvent => Boolean(event));
    const timeline =
      hasHeading(timelineHeading) || timelineEvents.length > 0
        ? { heading: timelineHeading, events: timelineEvents }
        : null;

    return {
      title: cleanText(page.title),
      hero: {
        heading: heroHeading,
        image: mapMedia(page.featuredImage?.node ?? null),
      },
      intro,
      visionMission: visionMission.length > 0 ? visionMission : null,
      values,
      ceo,
      timeline,
    };
  } catch (error) {
    console.error("Failed to load About Us page from WordPress:", error);
    return null;
  }
}
