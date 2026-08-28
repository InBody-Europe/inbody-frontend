import { fetchGraphQL } from "@/lib/graphql/client";
import type { HeroCta } from "@/lib/graphql/homepage";
import { decodeHtmlEntities } from "@/lib/gravity-forms";
import { wordpressMediaSrc } from "@/lib/wordpress";

const LIST_SECTOR_SLUGS_QUERY = /* GraphQL */ `
  query ListSectorSlugs {
    sectors(first: 100) {
      nodes {
        slug
      }
    }
  }
`;

const SECTOR_PAGE_QUERY = /* GraphQL */ `
  query GetSector($slug: ID!) {
    sector(id: $slug, idType: URI) {
      title
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      sectorPageContent {
        sector_hero_heading_line_1
        sector_hero_heading_highlight
        sector_hero_cta {
          url
          title
          target
        }
      }
    }
  }
`;

type ListSectorSlugsResponse = {
  sectors: {
    nodes: Array<{ slug: string | null }>;
  } | null;
};

type SectorPageResponse = {
  sector: {
    title: string | null;
    featuredImage: {
      node: {
        sourceUrl: string | null;
        altText: string | null;
      } | null;
    } | null;
    sectorPageContent: {
      sector_hero_heading_line_1: string | null;
      sector_hero_heading_highlight: string | null;
      sector_hero_cta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
    } | null;
  } | null;
};

export type SectorHeroImage = {
  src: string;
  alt: string;
};

export type SectorHeroData = {
  headingLine1: string | null;
  headingHighlight: string | null;
  cta: HeroCta | null;
  image: SectorHeroImage | null;
};

export type SectorPageData = {
  title: string;
  hero: SectorHeroData;
};

function sectorUri(slug: string) {
  const trimmed = slug.replace(/^\/+|\/+$/g, "");
  return `/sector/${trimmed}/`;
}

function mapCta(
  cta: {
    url: string | null;
    title: string | null;
    target: string | null;
  } | null | undefined,
): HeroCta | null {
  const title = cta?.title?.trim();
  const url = cta?.url?.trim();
  if (!title || !url) return null;

  return {
    title: decodeHtmlEntities(title),
    url,
    target: cta?.target?.trim() || undefined,
  };
}

export async function getSectorSlugs(): Promise<Array<{ slug: string }>> {
  try {
    const data = await fetchGraphQL<ListSectorSlugsResponse>(LIST_SECTOR_SLUGS_QUERY);
    return (data.sectors?.nodes ?? [])
      .map((node) => node.slug?.trim() ?? "")
      .filter(Boolean)
      .map((slug) => ({ slug }));
  } catch (error) {
    console.error("Failed to list sector slugs from WordPress:", error);
    return [];
  }
}

export async function getSectorPage(slug: string): Promise<SectorPageData | null> {
  try {
    const data = await fetchGraphQL<SectorPageResponse>(SECTOR_PAGE_QUERY, {
      slug: sectorUri(slug),
    });
    const sector = data.sector;
    if (!sector?.title?.trim()) return null;

    const content = sector.sectorPageContent;
    const imageNode = sector.featuredImage?.node;
    const image = imageNode?.sourceUrl
      ? {
          src: wordpressMediaSrc(imageNode.sourceUrl),
          alt: imageNode.altText?.trim() ?? "",
        }
      : null;

    const headingLine1 = content?.sector_hero_heading_line_1?.trim()
      ? decodeHtmlEntities(content.sector_hero_heading_line_1.trim())
      : null;
    const headingHighlight = content?.sector_hero_heading_highlight?.trim()
      ? decodeHtmlEntities(content.sector_hero_heading_highlight.trim())
      : null;

    return {
      title: decodeHtmlEntities(sector.title.trim()),
      hero: {
        headingLine1,
        headingHighlight,
        cta: mapCta(content?.sector_hero_cta ?? null),
        image,
      },
    };
  } catch (error) {
    console.error(`Failed to load sector "${slug}" from WordPress:`, error);
    return null;
  }
}
