import { cache } from "react";
import { fetchGraphQL } from "@/lib/graphql/client";
import type { HeroImage } from "@/lib/graphql/homepage";
import { wordpressMediaSrc } from "@/lib/wordpress";

const GLOBAL_PRODUCT_BLOCKS_QUERY = /* GraphQL */ `
  query GlobalProductBlocks {
    productPageGlobalBlocks {
      productPageGlobalBlocksContent {
        lookinbody_image {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        lookinbody_heading_start
        lookinbody_heading_highlight
        lookinbodyDescription {
          paragraph
        }
        app_image {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        app_heading_start
        app_heading_highlight
        appDescription {
          paragraph
        }
        appStoreBadge {
          node {
            sourceUrl
            altText
          }
        }
        appStoreUrl
        googlePlayBadge {
          node {
            sourceUrl
            altText
          }
        }
        googlePlayUrl
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
  mediaDetails: {
    width: number | null;
    height: number | null;
  } | null;
} | null;

type BadgeNode = {
  sourceUrl: string | null;
  altText: string | null;
} | null;

type GlobalProductBlocksResponse = {
  productPageGlobalBlocks: {
    productPageGlobalBlocksContent: {
      lookinbody_image: { node: MediaNode } | null;
      lookinbody_heading_start: string | null;
      lookinbody_heading_highlight: string | null;
      lookinbodyDescription: Array<{ paragraph: string | null }> | null;
      app_image: { node: MediaNode } | null;
      app_heading_start: string | null;
      app_heading_highlight: string | null;
      appDescription: Array<{ paragraph: string | null }> | null;
      appStoreBadge: { node: BadgeNode } | null;
      appStoreUrl: string | null;
      googlePlayBadge: { node: BadgeNode } | null;
      googlePlayUrl: string | null;
    } | null;
  } | null;
};

export type LookinbodyWebBlockData = {
  headingStart: string;
  headingHighlight: string;
  paragraphs: string[];
  image: HeroImage | null;
};

export type InbodyAppStoreButton = {
  store: "appStore" | "googlePlay";
  href: string;
  badgeSrc: string;
  alt: string;
};

export type InbodyAppBlockData = {
  headingStart: string;
  headingHighlight: string;
  paragraphs: string[];
  image: HeroImage | null;
  storeButtons: InbodyAppStoreButton[];
};

export type ProductGlobalBlocksData = {
  lookinbodyWeb: LookinbodyWebBlockData | null;
  inbodyApp: InbodyAppBlockData | null;
};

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

function mapParagraphs(
  rows: Array<{ paragraph: string | null }> | null | undefined,
): string[] {
  return (rows ?? [])
    .map((item) => item.paragraph?.replace(/\u00a0/g, " ").trim() ?? "")
    .filter(Boolean);
}

/** SVG store badges — no mediaDetails; map src only when badge + URL are both set. */
function mapStoreButtons(content: {
  appStoreBadge?: { node: BadgeNode } | null;
  appStoreUrl?: string | null;
  googlePlayBadge?: { node: BadgeNode } | null;
  googlePlayUrl?: string | null;
} | null | undefined): InbodyAppStoreButton[] {
  if (!content) return [];

  const buttons: InbodyAppStoreButton[] = [];

  const appStoreSrc = content.appStoreBadge?.node?.sourceUrl?.trim();
  const appStoreUrl = content.appStoreUrl?.trim();
  if (appStoreSrc && appStoreUrl) {
    buttons.push({
      store: "appStore",
      href: appStoreUrl,
      badgeSrc: wordpressMediaSrc(appStoreSrc),
      alt:
        content.appStoreBadge?.node?.altText?.trim() ||
        "Download on the App Store",
    });
  }

  const googlePlaySrc = content.googlePlayBadge?.node?.sourceUrl?.trim();
  const googlePlayUrl = content.googlePlayUrl?.trim();
  if (googlePlaySrc && googlePlayUrl) {
    buttons.push({
      store: "googlePlay",
      href: googlePlayUrl,
      badgeSrc: wordpressMediaSrc(googlePlaySrc),
      alt:
        content.googlePlayBadge?.node?.altText?.trim() ||
        "Get it on Google Play",
    });
  }

  return buttons;
}

/** Memoized per-request — safe to call from multiple places without refetching. */
export const getProductGlobalBlocks = cache(
  async (): Promise<ProductGlobalBlocksData> => {
    try {
      const data = await fetchGraphQL<GlobalProductBlocksResponse>(
        GLOBAL_PRODUCT_BLOCKS_QUERY,
      );
      const content = data.productPageGlobalBlocks?.productPageGlobalBlocksContent;

      const lookinbodyHeadingStart = content?.lookinbody_heading_start?.trim() || "";
      const lookinbodyHeadingHighlight =
        content?.lookinbody_heading_highlight?.trim() || "";
      const lookinbodyParagraphs = mapParagraphs(content?.lookinbodyDescription);
      const lookinbodyImage = mapImage(
        content?.lookinbody_image?.node ?? null,
        "Lookin'Body Web",
      );

      const lookinbodyWeb: LookinbodyWebBlockData | null =
        lookinbodyImage ||
        lookinbodyHeadingStart ||
        lookinbodyHeadingHighlight ||
        lookinbodyParagraphs.length > 0
          ? {
              headingStart: lookinbodyHeadingStart,
              headingHighlight: lookinbodyHeadingHighlight,
              paragraphs: lookinbodyParagraphs,
              image: lookinbodyImage,
            }
          : null;

      const appHeadingStart = content?.app_heading_start?.trim() || "";
      const appHeadingHighlight = content?.app_heading_highlight?.trim() || "";
      const appParagraphs = mapParagraphs(content?.appDescription);
      const appImage = mapImage(content?.app_image?.node ?? null, "InBody App");
      const storeButtons = mapStoreButtons(content);

      const inbodyApp: InbodyAppBlockData | null =
        appImage ||
        appHeadingStart ||
        appHeadingHighlight ||
        appParagraphs.length > 0 ||
        storeButtons.length > 0
          ? {
              headingStart: appHeadingStart,
              headingHighlight: appHeadingHighlight,
              paragraphs: appParagraphs,
              image: appImage,
              storeButtons,
            }
          : null;

      return { lookinbodyWeb, inbodyApp };
    } catch (error) {
      console.error("Failed to load product page global blocks:", error);
      return { lookinbodyWeb: null, inbodyApp: null };
    }
  },
);
