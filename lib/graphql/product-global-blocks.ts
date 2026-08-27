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
    } | null;
  } | null;
};

export type LookinbodyWebBlockData = {
  headingStart: string;
  headingHighlight: string;
  paragraphs: string[];
  image: HeroImage | null;
};

export type InbodyAppBlockData = {
  headingStart: string;
  headingHighlight: string;
  paragraphs: string[];
  image: HeroImage | null;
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

      const inbodyApp: InbodyAppBlockData | null =
        appImage || appHeadingStart || appHeadingHighlight || appParagraphs.length > 0
          ? {
              headingStart: appHeadingStart,
              headingHighlight: appHeadingHighlight,
              paragraphs: appParagraphs,
              image: appImage,
            }
          : null;

      return { lookinbodyWeb, inbodyApp };
    } catch (error) {
      console.error("Failed to load product page global blocks:", error);
      return { lookinbodyWeb: null, inbodyApp: null };
    }
  },
);
