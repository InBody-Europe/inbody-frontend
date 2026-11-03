import { cache } from "react";
import { fetchGraphQL } from "@/lib/graphql/client";
import {
  cleanText,
  mapHeadingParts,
  splitParagraphs,
  type HeadingParts,
} from "@/lib/text";
import { wordpressMediaSrc } from "@/lib/wordpress";

const FAQ_PAGE_QUERY = /* GraphQL */ `
  query GetFaqPage {
    page(id: "/faq/", idType: URI) {
      title
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      faqPageContent {
        faq_hero_heading_start
        faq_hero_heading_highlight
        faq_hero_heading_end
        faq_intro_heading_start
        faq_intro_heading_highlight
        faq_intro_heading_end
        faq_intro_text
      }
    }
    faqCategories(first: 50) {
      nodes {
        name
        slug
        faqCategoryContent {
          faq_category_heading_start
          faq_category_heading_highlight
          faq_category_order
        }
        faqs(first: 100, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
          nodes {
            title
            menuOrder
            faqContent {
              faq_answer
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

type FaqPageResponse = {
  page: {
    title: string | null;
    featuredImage: { node: MediaNode } | null;
    faqPageContent: {
      faq_hero_heading_start: string | null;
      faq_hero_heading_highlight: string | null;
      faq_hero_heading_end: string | null;
      faq_intro_heading_start: string | null;
      faq_intro_heading_highlight: string | null;
      faq_intro_heading_end: string | null;
      faq_intro_text: string | null;
    } | null;
  } | null;
  faqCategories: {
    nodes: Array<{
      name: string | null;
      slug: string | null;
      faqCategoryContent: {
        faq_category_heading_start: string | null;
        faq_category_heading_highlight: string | null;
        faq_category_order: number | null;
      } | null;
      faqs: {
        nodes: Array<{
          title: string | null;
          menuOrder: number | null;
          faqContent: { faq_answer: string | null } | null;
        } | null>;
      } | null;
    } | null>;
  } | null;
};

export type FaqMedia = {
  src: string;
  alt: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answerHtml: string;
  answerPlain: string;
  menuOrder: number;
};

export type FaqCategory = {
  name: string;
  slug: string;
  order: number | null;
  heading: HeadingParts;
  faqs: FaqItem[];
};

export type FaqPageData = {
  title: string;
  hero: {
    heading: HeadingParts;
    image: FaqMedia | null;
  };
  intro: {
    heading: HeadingParts;
    paragraphs: string[];
  };
  categories: FaqCategory[];
};

function mapMedia(node: MediaNode): FaqMedia | null {
  if (!node?.sourceUrl) return null;
  return {
    src: wordpressMediaSrc(node.sourceUrl),
    alt: node.altText ?? "",
  };
}

/** Strip CMS HTML to plain text for JSON-LD. */
export function htmlToPlainText(html: string): string {
  return cleanText(
    html
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|li|h[1-6]|div|tr)>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  );
}

function sortCategories(categories: FaqCategory[]): FaqCategory[] {
  return [...categories].sort((a, b) => {
    if (a.order == null && b.order == null) {
      return a.name.localeCompare(b.name);
    }
    if (a.order == null) return 1;
    if (b.order == null) return -1;
    if (a.order !== b.order) return a.order - b.order;
    return a.name.localeCompare(b.name);
  });
}

export const getFaqPage = cache(async (): Promise<FaqPageData | null> => {
  try {
    const data = await fetchGraphQL<FaqPageResponse>(FAQ_PAGE_QUERY);
    const page = data.page;
    if (!page?.title?.trim()) return null;

    const content = page.faqPageContent;
    const categories = sortCategories(
      (data.faqCategories?.nodes ?? [])
        .filter((node): node is NonNullable<typeof node> => Boolean(node?.slug))
        .map((node) => {
          const slug = cleanText(node.slug!);
          const name = node.name?.trim() ? cleanText(node.name) : slug;
          const catContent = node.faqCategoryContent;
          const faqs = (node.faqs?.nodes ?? [])
            .filter((faq): faq is NonNullable<typeof faq> => Boolean(faq))
            .map((faq, index) => {
              const question = faq.title?.trim() ? cleanText(faq.title) : "";
              const answerHtml = faq.faqContent?.faq_answer?.trim()
                ? faq.faqContent.faq_answer.trim()
                : "";
              return {
                id: `${slug}-${index}`,
                question,
                answerHtml,
                answerPlain: answerHtml ? htmlToPlainText(answerHtml) : "",
                menuOrder: faq.menuOrder ?? 0,
              };
            })
            .filter((faq) => faq.question)
            .sort((a, b) => a.menuOrder - b.menuOrder);

          return {
            name,
            slug,
            order: catContent?.faq_category_order ?? null,
            heading: mapHeadingParts(
              catContent?.faq_category_heading_start,
              catContent?.faq_category_heading_highlight,
              null,
            ),
            faqs,
          };
        }),
    );

    return {
      title: cleanText(page.title),
      hero: {
        heading: mapHeadingParts(
          content?.faq_hero_heading_start,
          content?.faq_hero_heading_highlight,
          content?.faq_hero_heading_end,
        ),
        image: mapMedia(page.featuredImage?.node ?? null),
      },
      intro: {
        heading: mapHeadingParts(
          content?.faq_intro_heading_start,
          content?.faq_intro_heading_highlight,
          content?.faq_intro_heading_end,
        ),
        paragraphs: splitParagraphs(content?.faq_intro_text),
      },
      categories,
    };
  } catch (error) {
    console.error("Failed to load FAQ page from WordPress:", error);
    return null;
  }
});
