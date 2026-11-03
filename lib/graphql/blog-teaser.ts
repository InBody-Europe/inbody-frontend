import { fetchGraphQL } from "@/lib/graphql/client";
import { wordpressMediaSrc } from "@/lib/wordpress";

/** Shared posts selection — homepage and Body Composition must stay identical. */
export const BLOG_TEASER_POSTS_SELECTION = /* GraphQL */ `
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
`;

const HOMEPAGE_BLOG_TEASER_QUERY = /* GraphQL */ `
  query HomeBlogTeaser {
    page(id: "/", idType: URI) {
      homePageContent {
        blogHeading
        blogSubheading
        blogDescription
      }
    }
    ${BLOG_TEASER_POSTS_SELECTION}
  }
`;

const BLOG_TEASER_POSTS_QUERY = /* GraphQL */ `
  query BlogTeaserPosts {
    ${BLOG_TEASER_POSTS_SELECTION}
  }
`;

type RawBlogTeaserPost = {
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
};

type BlogTeaserPostsResponse = {
  posts: {
    nodes: RawBlogTeaserPost[];
  } | null;
};

type HomepageBlogTeaserResponse = {
  page: {
    homePageContent: {
      blogHeading: string | null;
      blogSubheading: string | null;
      blogDescription: string | null;
    } | null;
  } | null;
} & BlogTeaserPostsResponse;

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

/** Map WP post nodes into BlogTeaser cards (same for homepage + BC). */
export function mapBlogTeaserPosts(
  nodes: Array<RawBlogTeaserPost | null> | null | undefined,
): BlogTeaserPost[] {
  return (nodes ?? [])
    .filter((node): node is RawBlogTeaserPost => Boolean(node))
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
}

/** 4 most recent published posts — shared by homepage and Body Composition. */
export async function getBlogTeaserPosts(): Promise<BlogTeaserPost[]> {
  try {
    const data = await fetchGraphQL<BlogTeaserPostsResponse>(BLOG_TEASER_POSTS_QUERY);
    return mapBlogTeaserPosts(data.posts?.nodes);
  } catch (error) {
    console.error("Failed to load blog teaser posts from WordPress:", error);
    return [];
  }
}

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

    const posts = mapBlogTeaserPosts(data.posts?.nodes);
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
