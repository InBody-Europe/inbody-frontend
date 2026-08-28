import { fetchGraphQL } from "@/lib/graphql/client";
import type { ContactFormBlockData } from "@/lib/graphql/contact-form";
import type { HeroImage } from "@/lib/graphql/homepage";
import { decodeHtmlEntities, getGravityForm } from "@/lib/gravity-forms";
import { wordpressMediaSrc } from "@/lib/wordpress";

const ANALYZERS_SLUG = "body-composition-analyzers";
const ACCESSORIES_SLUG = "accessories";

const ANALYZER_PRODUCT_ORDER = [
  "inbody-970s",
  "inbody-770s",
  "inbody-580",
  "inbody-380",
  "inbody-270s",
  "inbody-bwa2-0s",
  "inbody-s10",
  "inbody-fra",
];

const ACCESSORY_PRODUCT_ORDER = [
  "inbody-bpbio-750",
  "inbody-bsm-170",
  "inbody-ingrip",
];

const PRODUCT_OVERVIEW_QUERY = /* GraphQL */ `
  query ProductOverview {
    page(id: "/product-overview/", idType: URI) {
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
      productOverviewPageContent {
        overview_heading_start
        overview_heading_highlight
        overview_heading_end
        accessories_heading
        accessories_subheading
        contactHeadingLine1
        contactHeadingHighlight
        contactDescription {
          paragraph
        }
        contactSupportLink {
          url
          title
        }
        contactFormId
      }
    }
    productCategories {
      nodes {
        name
        slug
        products {
          nodes {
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
            productPageContent {
              cardDescription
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
  mediaDetails: {
    width: number | null;
    height: number | null;
  } | null;
} | null;

type ProductOverviewResponse = {
  page: {
    title: string | null;
    featuredImage: { node: MediaNode } | null;
    productOverviewPageContent: {
      overview_heading_start: string | null;
      overview_heading_highlight: string | null;
      overview_heading_end: string | null;
      accessories_heading: string | null;
      accessories_subheading: string | null;
      contactHeadingLine1: string | null;
      contactHeadingHighlight: string | null;
      contactDescription: Array<{ paragraph: string | null } | null> | null;
      contactSupportLink: {
        url: string | null;
        title: string | null;
      } | null;
      contactFormId: number | null;
    } | null;
  } | null;
  productCategories: {
    nodes: Array<{
      name: string | null;
      slug: string | null;
      products: {
        nodes: Array<{
          title: string | null;
          slug: string | null;
          featuredImage: { node: MediaNode } | null;
          productPageContent: {
            cardDescription: string | null;
          } | null;
        } | null>;
      } | null;
    } | null>;
  } | null;
};

export type ProductOverviewCard = {
  title: string;
  href: string;
  description: string | null;
  image: HeroImage | null;
};

export type ProductOverviewAnalyzersSection = {
  headingStart: string;
  headingHighlight: string;
  headingEnd: string;
  products: ProductOverviewCard[];
};

export type ProductOverviewAccessoriesSection = {
  heading: string;
  subheading: string;
  products: ProductOverviewCard[];
};

export type ProductOverviewHeroData = {
  title: string;
  image: HeroImage | null;
};

export type ProductOverviewPageData = {
  hero: ProductOverviewHeroData;
  analyzers: ProductOverviewAnalyzersSection | null;
  accessories: ProductOverviewAccessoriesSection | null;
  contact: ContactFormBlockData | null;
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

function mapProductCard(
  node: {
    title: string | null;
    slug: string | null;
    featuredImage: { node: MediaNode } | null;
    productPageContent: {
      cardDescription: string | null;
    } | null;
  } | null,
): ProductOverviewCard | null {
  if (!node) return null;

  const title = node.title?.trim();
  const slug = node.slug?.trim();
  if (!title || !slug) return null;

  const descriptionRaw = node.productPageContent?.cardDescription?.trim();
  const description = descriptionRaw ? decodeHtmlEntities(descriptionRaw) : null;

  return {
    title,
    href: `/product/${slug}`,
    description,
    image: mapImage(node.featuredImage?.node ?? null, title),
  };
}

function sortProducts(products: ProductOverviewCard[], order: string[]) {
  const rank = new Map(order.map((slug, index) => [slug, index]));

  return [...products].sort((a, b) => {
    const aSlug = a.href.replace(/^\/product\//, "");
    const bSlug = b.href.replace(/^\/product\//, "");
    const aRank = rank.get(aSlug) ?? order.length;
    const bRank = rank.get(bSlug) ?? order.length;

    if (aRank !== bRank) return aRank - bRank;
    return a.title.localeCompare(b.title);
  });
}

function productsForCategory(slug: string, response: ProductOverviewResponse) {
  const category = response.productCategories?.nodes?.find(
    (node) => node?.slug?.trim() === slug,
  );

  const products = (category?.products?.nodes ?? [])
    .map(mapProductCard)
    .filter((product): product is ProductOverviewCard => product !== null);

  if (slug === ANALYZERS_SLUG) return sortProducts(products, ANALYZER_PRODUCT_ORDER);
  if (slug === ACCESSORIES_SLUG) return sortProducts(products, ACCESSORY_PRODUCT_ORDER);
  return products;
}

export async function getProductOverviewPage(): Promise<ProductOverviewPageData | null> {
  try {
    const data = await fetchGraphQL<ProductOverviewResponse>(PRODUCT_OVERVIEW_QUERY);
    const content = data.page?.productOverviewPageContent;
    if (!content) return null;

    const pageTitle = data.page?.title?.trim() || "Product Overview";
    const heroImage = mapImage(
      data.page?.featuredImage?.node ?? null,
      `${pageTitle} hero`,
    );

    const analyzersProducts = productsForCategory(ANALYZERS_SLUG, data);
    const accessoriesProducts = productsForCategory(ACCESSORIES_SLUG, data);

    const headingStart = content.overview_heading_start?.trim() || "";
    const headingHighlight = content.overview_heading_highlight?.trim() || "";
    const headingEnd = content.overview_heading_end?.trim() || "";
    const accessoriesHeading = content.accessories_heading?.trim() || "";
    const accessoriesSubheading = content.accessories_subheading?.trim() || "";

    const analyzers: ProductOverviewAnalyzersSection | null =
      headingStart && headingHighlight && analyzersProducts.length > 0
        ? {
            headingStart: decodeHtmlEntities(headingStart),
            headingHighlight: decodeHtmlEntities(headingHighlight),
            headingEnd: decodeHtmlEntities(headingEnd),
            products: analyzersProducts,
          }
        : null;

    const accessories: ProductOverviewAccessoriesSection | null =
      accessoriesHeading && accessoriesProducts.length > 0
        ? {
            heading: decodeHtmlEntities(accessoriesHeading),
            subheading: decodeHtmlEntities(accessoriesSubheading),
            products: accessoriesProducts,
          }
        : null;

    const contactHeadingLine1 = content.contactHeadingLine1?.trim();
    const contactHeadingHighlight = content.contactHeadingHighlight?.trim();
    const contactFormId = content.contactFormId;

    let contact: ContactFormBlockData | null = null;
    if (contactHeadingLine1 && contactHeadingHighlight && contactFormId) {
      const form = await getGravityForm(contactFormId);
      if (form) {
        const description = (content.contactDescription ?? [])
          .map((row) => decodeHtmlEntities(row?.paragraph?.trim() || ""))
          .filter(Boolean);

        const linkUrl = content.contactSupportLink?.url?.trim();
        const linkTitle = content.contactSupportLink?.title?.trim();

        contact = {
          headingLine1: decodeHtmlEntities(contactHeadingLine1),
          headingHighlight: decodeHtmlEntities(contactHeadingHighlight),
          description,
          supportLink:
            linkUrl && linkTitle
              ? {
                  url: linkUrl,
                  title: decodeHtmlEntities(linkTitle),
                }
              : null,
          form,
        };
      }
    }

    return {
      hero: {
        title: decodeHtmlEntities(pageTitle),
        image: heroImage,
      },
      analyzers,
      accessories,
      contact,
    };
  } catch (error) {
    console.error("Failed to load product overview page from WordPress:", error);
    return null;
  }
}
