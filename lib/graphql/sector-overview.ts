import { fetchGraphQL } from "@/lib/graphql/client";
import {
  cleanText,
  mapHeadingParts,
  type HeadingParts,
} from "@/lib/text";
import { wordpressMediaSrc } from "@/lib/wordpress";

const SECTOR_OVERVIEW_QUERY = /* GraphQL */ `
  query GetSectorOverview {
    page(id: "/applications/", idType: URI) {
      title
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      applicationsHero {
        apps_hero_heading_start
        apps_hero_heading_highlight
        apps_hero_heading_end
      }
    }
    sectors(first: 50, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
      nodes {
        title
        uri
        menuOrder
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        sectorPageContent {
          sector_key
        }
      }
    }
  }
`;

type MediaNode = {
  sourceUrl: string | null;
  altText: string | null;
} | null;

type SectorOverviewResponse = {
  page: {
    title: string | null;
    featuredImage: { node: MediaNode } | null;
    applicationsHero: {
      apps_hero_heading_start: string | null;
      apps_hero_heading_highlight: string | null;
      apps_hero_heading_end: string | null;
    } | null;
  } | null;
  sectors: {
    nodes: Array<{
      title: string | null;
      uri: string | null;
      menuOrder: number | null;
      featuredImage: { node: MediaNode } | null;
      sectorPageContent: {
        sector_key: string[] | string | null;
      } | null;
    } | null>;
  } | null;
};

export type SectorOverviewMedia = {
  src: string;
  alt: string;
};

export type SectorOverviewCard = {
  title: string;
  uri: string;
  menuOrder: number;
  image: SectorOverviewMedia | null;
  sectorKey: string | null;
};

export type SectorOverviewPageData = {
  title: string;
  hero: {
    heading: HeadingParts;
    image: SectorOverviewMedia | null;
  };
  sectors: SectorOverviewCard[];
};

function mapMedia(node: MediaNode): SectorOverviewMedia | null {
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

export async function getSectorOverviewPage(): Promise<SectorOverviewPageData | null> {
  try {
    const data = await fetchGraphQL<SectorOverviewResponse>(SECTOR_OVERVIEW_QUERY);
    const page = data.page;
    if (!page?.title?.trim()) return null;

    const heroContent = page.applicationsHero;
    const heading = mapHeadingParts(
      heroContent?.apps_hero_heading_start,
      heroContent?.apps_hero_heading_highlight,
      heroContent?.apps_hero_heading_end,
    );

    const sectors = (data.sectors?.nodes ?? [])
      .filter((node): node is NonNullable<typeof node> => Boolean(node))
      .map((node) => {
        const title = node.title?.trim() ? cleanText(node.title) : "";
        const uri = node.uri?.trim() ?? "";
        if (!title || !uri) return null;

        const menuOrder =
          typeof node.menuOrder === "number" && Number.isFinite(node.menuOrder)
            ? node.menuOrder
            : Number.MAX_SAFE_INTEGER;

        const sectorKeyRaw = firstSelect(node.sectorPageContent?.sector_key);
        const sectorKey = sectorKeyRaw || null;

        return {
          title,
          uri,
          menuOrder,
          image: mapMedia(node.featuredImage?.node ?? null),
          sectorKey,
        } satisfies SectorOverviewCard;
      })
      .filter((row): row is SectorOverviewCard => Boolean(row))
      .sort((a, b) => {
        if (a.menuOrder !== b.menuOrder) return a.menuOrder - b.menuOrder;
        return a.title.localeCompare(b.title);
      });

    return {
      title: cleanText(page.title),
      hero: {
        heading,
        image: mapMedia(page.featuredImage?.node ?? null),
      },
      sectors,
    };
  } catch (error) {
    console.error("Failed to load Sector Overview page from WordPress:", error);
    return null;
  }
}
