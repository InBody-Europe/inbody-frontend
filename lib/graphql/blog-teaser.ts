import { fetchGraphQL } from "@/lib/graphql/client";
import { wordpressMediaSrc } from "@/lib/wordpress";

const HOMEPAGE_BLOG_TEASER_QUERY = /* GraphQL */ `
  query HomeBlogTeaser {
    page(id: "/", idType: URI) {
      homePageContent {
        blogHeading
        blogSubheading
        blogDescription
      }
    }
    posts(first: 4) {
      nodes {
        id
        title
        excerpt
        uri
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
`;

type HomepageBlogTeaserResponse = {
  page: {
    homePageContent: {
      blogHeading: string | null;
      blogSubheading: string | null;
      blogDescription: string | null;
    } | null;
  } | null;
  posts: {
    nodes: Array<{
      id: string;
      title: string | null;
      excerpt: string | null;
      uri: string | null;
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
    }>;
  } | null;
};

export type BlogTeaserPost = {
  id: string;
  title: string;
  excerptHtml: string;
  uri: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
};

export type HomepageBlogTeaser = {
  heading: string;
  subheading: string;
  description: string;
  posts: BlogTeaserPost[];
};

export async function getHomepageBlogTeaser(): Promise<HomepageBlogTeaser | null> {
  try {
    const data = await fetchGraphQL<HomepageBlogTeaserResponse>(
      HOMEPAGE_BLOG_TEASER_QUERY,
    );
    const content = data.page?.homePageContent;
    if (!content?.blogHeading?.trim() || !content.blogSubheading?.trim()) {
      return null;
    }

    const rawHeading = content.blogHeading.trim();
    const heading = rawHeading.replace(/^InBody\s+/i, "") || rawHeading;

    const posts = (data.posts?.nodes ?? [])
      .filter((node) => node.title?.trim() && node.uri?.trim())
      .map((node) => {
        const imageNode = node.featuredImage?.node;
        const title = node.title!.trim();

        return {
          id: node.id,
          title,
          excerptHtml: node.excerpt?.trim() || "",
          uri: node.uri!,
          image:
            imageNode?.sourceUrl &&
            imageNode.mediaDetails?.width &&
            imageNode.mediaDetails.height
              ? {
                  src: wordpressMediaSrc(imageNode.sourceUrl),
                  // TODO: real alt text in WP Media Library before launch.
                  alt: imageNode.altText?.trim() || title,
                  width: imageNode.mediaDetails.width,
                  height: imageNode.mediaDetails.height,
                }
              : null,
        } satisfies BlogTeaserPost;
      });

    if (posts.length === 0) return null;

    return {
      heading,
      subheading: content.blogSubheading.trim(),
      description: (content.blogDescription ?? "")
        .replace(/\r\n/g, "\n")
        .trim(),
      posts,
    };
  } catch (error) {
    console.error("Failed to load homepage blog teaser from WordPress:", error);
    return null;
  }
}
