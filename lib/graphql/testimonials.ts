import { fetchGraphQL } from "@/lib/graphql/client";
import { decodeHtmlEntities } from "@/lib/gravity-forms";
import { wordpressMediaSrc } from "@/lib/wordpress";

const TESTIMONIALS_BY_CATEGORY_QUERY = /* GraphQL */ `
  query GetTestimonialsByCategory($categorySlug: [String]) {
    testimonialCategories(where: { slug: $categorySlug }) {
      nodes {
        name
        testimonials {
          nodes {
            id
            title
            testimonialContent {
              testimonialName
              testimonialAvatar {
                node {
                  sourceUrl
                  altText
                }
              }
              testimonialQuote
            }
          }
        }
      }
    }
  }
`;

type TestimonialsByCategoryResponse = {
  testimonialCategories: {
    nodes: Array<{
      name: string | null;
      testimonials: {
        nodes: Array<{
          id: string;
          title: string | null;
          testimonialContent: {
            testimonialName: string | null;
            testimonialAvatar: {
              node: {
                sourceUrl: string | null;
                altText: string | null;
              } | null;
            } | null;
            testimonialQuote: string | null;
          } | null;
        } | null>;
      } | null;
    } | null>;
  } | null;
};

export type Testimonial = {
  id: string;
  name: string;
  quoteParagraphs: string[];
  avatar: { src: string; alt: string } | null;
};

/** Split CMS quote text on blank lines; soft wraps become spaces. */
export function splitTestimonialQuote(raw: string): string[] {
  const normalized = raw
    .replace(/\r\n/g, "\n")
    .replace(/\u2028|\u2029/g, "\n")
    .replace(/\r/g, "\n");

  return normalized
    .split(/\n\s*\n/)
    .map((paragraph) =>
      paragraph
        .replace(/\n+/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

function normalizeTestimonials(
  data: TestimonialsByCategoryResponse,
): Testimonial[] {
  const seen = new Set<string>();
  const items: Testimonial[] = [];

  for (const category of data.testimonialCategories?.nodes ?? []) {
    for (const node of category?.testimonials?.nodes ?? []) {
      if (!node?.id || seen.has(node.id)) continue;
      seen.add(node.id);

      const content = node.testimonialContent;
      const nameRaw =
        content?.testimonialName?.trim() || node.title?.trim() || "";
      const quoteRaw = content?.testimonialQuote?.trim() || "";
      if (!nameRaw || !quoteRaw) continue;

      const name = decodeHtmlEntities(nameRaw);
      const quoteParagraphs = splitTestimonialQuote(
        decodeHtmlEntities(quoteRaw),
      );
      if (quoteParagraphs.length === 0) continue;

      const avatarNode = content?.testimonialAvatar?.node;
      const avatar = avatarNode?.sourceUrl
        ? {
            src: wordpressMediaSrc(avatarNode.sourceUrl),
            alt: avatarNode.altText?.trim() || name,
          }
        : null;

      items.push({ id: node.id, name, quoteParagraphs, avatar });
    }
  }

  return items;
}

/** Fetch testimonials for one or more taxonomy term slugs (e.g. sector-beauty). */
export async function getTestimonialsByCategory(
  categorySlug: string | string[],
): Promise<Testimonial[]> {
  const slugs = (Array.isArray(categorySlug) ? categorySlug : [categorySlug])
    .map((slug) => slug.trim())
    .filter(Boolean);

  if (slugs.length === 0) return [];

  try {
    const data = await fetchGraphQL<TestimonialsByCategoryResponse>(
      TESTIMONIALS_BY_CATEGORY_QUERY,
      { categorySlug: slugs },
    );
    return normalizeTestimonials(data);
  } catch (error) {
    console.error("Failed to load testimonials from WordPress:", error);
    return [];
  }
}
