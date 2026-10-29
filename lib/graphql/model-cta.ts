import { fetchGraphQL } from "@/lib/graphql/client";
import { wordpressMediaSrc } from "@/lib/wordpress";
import type { HeroCta } from "@/lib/graphql/homepage";

export type ModelCtaProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ModelCtaProduct = {
  id: string;
  title: string;
  image: ModelCtaProductImage;
};

/** Model CTA block props (reusable). */
export type ModelCtaBlockData = {
  headingLineStart: string;
  headingHighlight: string;
  headingLineEnd: string;
  cta: HeroCta | null;
  products: ModelCtaProduct[];
};

export type ModelCtaBlockProps = ModelCtaBlockData & {
  /** Optional band background (sector Device CTA). Homepage uses the idle gradient. */
  background?: { src: string; alt?: string } | null;
  /** Optional heading highlight color. Defaults to brand primary. */
  highlightColor?: string;
};

type ModelCtaFields = {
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
};

type HomepageModelCtaResponse = {
  page: {
    homePageContent: ModelCtaFields | null;
  } | null;
};

const HOMEPAGE_MODEL_CTA_QUERY = /* GraphQL */ `
  query HomepageModelCta {
    page(id: "/", idType: URI) {
      homePageContent {
        headingLineStart
        headingHighlight
        headingLineEnd
        cta {
          url
          title
          target
        }
        products(first: 10) {
          nodes {
            ... on Product {
              id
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
            }
          }
        }
      }
    }
  }
`;

/** Normalize flat ACF Model CTA fields into block props. */
export function normalizeModelCta(
  fields: ModelCtaFields | null | undefined,
): ModelCtaBlockData | null {
  if (!fields?.headingLineStart?.trim() || !fields.headingHighlight?.trim()) {
    return null;
  }

  const products = (fields.products?.nodes ?? [])
    .filter((node): node is NonNullable<typeof node> => Boolean(node?.id))
    .flatMap((node) => {
      const imageNode = node.featuredImage?.node;
      if (
        !imageNode?.sourceUrl ||
        !imageNode.mediaDetails?.width ||
        !imageNode.mediaDetails.height
      ) {
        return [];
      }

      const title = node.title?.trim() || "InBody model";

      return [
        {
          id: node.id,
          title,
          image: {
            src: wordpressMediaSrc(imageNode.sourceUrl),
            // TODO: real alt text in WP Media Library before launch.
            alt: imageNode.altText?.trim() || title,
            width: imageNode.mediaDetails.width,
            height: imageNode.mediaDetails.height,
          },
        } satisfies ModelCtaProduct,
      ];
    });

  const ctaTitle = fields.cta?.title?.trim();
  const ctaUrl = fields.cta?.url?.trim();

  return {
    headingLineStart: fields.headingLineStart.trim(),
    headingHighlight: fields.headingHighlight.trim(),
    headingLineEnd: fields.headingLineEnd?.trim() ?? "",
    cta:
      ctaTitle && ctaUrl
        ? {
            url: ctaUrl,
            title: ctaTitle,
            target: fields.cta?.target?.trim() || undefined,
          }
        : null,
    products,
  };
}

export async function getHomepageModelCta(): Promise<ModelCtaBlockData | null> {
  try {
    const data = await fetchGraphQL<HomepageModelCtaResponse>(
      HOMEPAGE_MODEL_CTA_QUERY,
    );
    return normalizeModelCta(data.page?.homePageContent);
  } catch (error) {
    console.error("Failed to load homepage model CTA from WordPress:", error);
    return null;
  }
}
