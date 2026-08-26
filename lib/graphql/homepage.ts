import { fetchGraphQL } from "@/lib/graphql/client";
import { wordpressMediaSrc } from "@/lib/wordpress";

const HOMEPAGE_HERO_QUERY = /* GraphQL */ `
  query HomepageHero {
    page(id: "/", idType: URI) {
      homePageContent {
        heroHeadingIntro
        heroRotatingWords {
          word
        }
        heroCta {
          url
          title
          target
        }
        heroBackgroundImage {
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
`;

type HomepageHeroResponse = {
  page: {
    homePageContent: {
      heroHeadingIntro: string | null;
      heroRotatingWords: Array<{ word: string | null }> | null;
      heroCta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      heroBackgroundImage: {
        node: {
          sourceUrl: string | null;
          altText: string | null;
          mediaDetails: {
            width: number | null;
            height: number | null;
          } | null;
        } | null;
      } | null;
    } | null;
  } | null;
};

export type HeroCta = {
  url: string;
  title: string;
  target?: string;
};

export type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type HomepageHero = {
  headingIntro: string;
  rotatingWords: string[];
  cta: HeroCta | null;
  image: HeroImage | null;
};

const SECTOR_ORDER = ["fitness", "corporate", "beauty", "pharmacy", "medical"];

const HOMEPAGE_SECTORS_QUERY = /* GraphQL */ `
  query HomeSectorsBlock {
    page(id: "/", idType: URI) {
      homePageContent {
        sectorsIntroHeading
        sectorsIntroDescription {
          paragraph
        }
        sectorsIntroCta {
          url
          title
          target
        }
        sectorsCtaLabel
      }
    }
    sectors(first: 20) {
      nodes {
        id
        title
        uri
        parentId
        sectorTeaser {
          teaserThumbnail {
            node {
              sourceUrl
              altText
            }
          }
          teaserParagraphs {
            paragraph
          }
          teaserBackground {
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

type HomepageSectorsResponse = {
  page: {
    homePageContent: {
      sectorsIntroHeading: string | null;
      sectorsIntroDescription: Array<{ paragraph: string | null }> | null;
      sectorsIntroCta: {
        url: string | null;
        title: string | null;
        target: string | null;
      } | null;
      sectorsCtaLabel: string | null;
    } | null;
  } | null;
  sectors: {
    nodes: Array<{
      id: string;
      title: string | null;
      uri: string | null;
      parentId: string | null;
      sectorTeaser: {
        teaserThumbnail: { node: { sourceUrl: string | null; altText: string | null } | null } | null;
        teaserParagraphs: Array<{ paragraph: string | null }> | null;
        teaserBackground: { node: { sourceUrl: string | null; altText: string | null } | null } | null;
      } | null;
    }>;
  } | null;
};

export type SectorCard = {
  id: string;
  title: string;
  uri: string;
  thumbnail: { src: string; alt: string };
  paragraphs: string[];
  background: { src: string; alt: string } | null;
};

export type HomepageSectors = {
  introHeading: string;
  introParagraphs: string[];
  introCta: HeroCta | null;
  ctaLabel: string;
  sectors: SectorCard[];
};

export async function getHomepageSectors(): Promise<HomepageSectors | null> {
  try {
    const data = await fetchGraphQL<HomepageSectorsResponse>(HOMEPAGE_SECTORS_QUERY);
    const content = data.page?.homePageContent;
    const nodes = data.sectors?.nodes ?? [];
    if (!content || nodes.length === 0) return null;

    const sectors = nodes
      .filter((node) => !node.parentId && node.title && node.uri && node.sectorTeaser?.teaserThumbnail?.node?.sourceUrl)
      .map((node) => {
        const title = node.title!;
        const thumb = node.sectorTeaser!.teaserThumbnail!.node!;
        const backgroundNode = node.sectorTeaser?.teaserBackground?.node;

        return {
          id: node.id,
          title,
          uri: node.uri!,
          thumbnail: {
            src: wordpressMediaSrc(thumb.sourceUrl!),
            // TODO: real alt text in WP Media Library before launch.
            alt: thumb.altText?.trim() || `${title} sector`,
          },
          paragraphs: (node.sectorTeaser?.teaserParagraphs ?? [])
            .map((item) => item.paragraph?.trim() ?? "")
            .filter(Boolean),
          background: backgroundNode?.sourceUrl
            ? {
                src: wordpressMediaSrc(backgroundNode.sourceUrl),
                // TODO: real alt text in WP Media Library before launch.
                alt: backgroundNode.altText?.trim() || `${title} sector background`,
              }
            : null,
        } satisfies SectorCard;
      })
      .sort(
        (a, b) =>
          SECTOR_ORDER.indexOf(a.title.toLowerCase()) - SECTOR_ORDER.indexOf(b.title.toLowerCase()),
      );

    if (sectors.length === 0) return null;

    const ctaTitle = content.sectorsIntroCta?.title?.trim();
    const ctaUrl = content.sectorsIntroCta?.url?.trim();

    return {
      introHeading: content.sectorsIntroHeading?.trim() || "Sectors",
      introParagraphs: (content.sectorsIntroDescription ?? [])
        .map((item) => item.paragraph?.trim() ?? "")
        .filter(Boolean),
      introCta:
        ctaTitle && ctaUrl
          ? {
              url: ctaUrl,
              title: ctaTitle,
              target: content.sectorsIntroCta?.target?.trim() || undefined,
            }
          : null,
      ctaLabel: content.sectorsCtaLabel?.trim() || "Find Out Now",
      sectors,
    };
  } catch (error) {
    console.error("Failed to load homepage sectors from WordPress:", error);
    return null;
  }
}

export async function getHomepageHero(): Promise<HomepageHero | null> {
  try {
    const data = await fetchGraphQL<HomepageHeroResponse>(HOMEPAGE_HERO_QUERY);
    const content = data.page?.homePageContent;
    if (!content?.heroHeadingIntro) return null;

    const imageNode = content.heroBackgroundImage?.node;
    const image =
      imageNode?.sourceUrl && imageNode.mediaDetails?.width && imageNode.mediaDetails.height
        ? {
            src: wordpressMediaSrc(imageNode.sourceUrl),
            // TODO: real alt text in WP Media Library before launch.
            alt: imageNode.altText?.trim() || "InBody body composition analyzers",
            width: imageNode.mediaDetails.width,
            height: imageNode.mediaDetails.height,
          }
        : null;

    const ctaTitle = content.heroCta?.title?.trim();
    const ctaUrl = content.heroCta?.url?.trim();

    return {
      headingIntro: content.heroHeadingIntro,
      rotatingWords: (content.heroRotatingWords ?? [])
        .map((item) => item.word?.trim() ?? "")
        .filter(Boolean),
      cta:
        ctaTitle && ctaUrl
          ? {
              url: ctaUrl,
              title: ctaTitle,
              target: content.heroCta?.target?.trim() || undefined,
            }
          : null,
      image,
    };
  } catch (error) {
    console.error("Failed to load homepage hero from WordPress:", error);
    return null;
  }
}
