import { cache } from "react";
import { fetchGraphQL } from "@/lib/graphql/client";
import { cleanText, mapHeadingParts, type HeadingParts } from "@/lib/text";

const WORLDWIDE_NETWORK_QUERY = /* GraphQL */ `
  query GetWorldwideNetwork {
    generalGlobalBlocks {
      globalWorldwideNetwork {
        worldwide_network_heading_start
        worldwide_network_heading_highlight
        worldwide_network_end
        worldwide_network_description
      }
    }
  }
`;

type WorldwideNetworkResponse = {
  generalGlobalBlocks: {
    globalWorldwideNetwork: {
      worldwide_network_heading_start: string | null;
      worldwide_network_heading_highlight: string | null;
      worldwide_network_end: string | null;
      worldwide_network_description: string | null;
    } | null;
  } | null;
};

export type WorldwideNetworkData = {
  heading: HeadingParts;
  description: string | null;
};

/** Memoized per-request — safe to call from multiple pages without refetching. */
export const getWorldwideNetwork = cache(
  async (): Promise<WorldwideNetworkData | null> => {
    try {
      const data = await fetchGraphQL<WorldwideNetworkResponse>(
        WORLDWIDE_NETWORK_QUERY,
      );
      const content = data.generalGlobalBlocks?.globalWorldwideNetwork;
      if (!content) return null;

      // End field is worldwide_network_end (no "heading") — confirmed WP naming.
      const heading = mapHeadingParts(
        content.worldwide_network_heading_start,
        content.worldwide_network_heading_highlight,
        content.worldwide_network_end,
      );
      const description = content.worldwide_network_description?.trim()
        ? cleanText(content.worldwide_network_description)
        : null;

      if (!heading.start && !heading.highlight && !heading.end && !description) {
        return null;
      }

      return { heading, description };
    } catch (error) {
      console.error("Failed to load worldwide network block:", error);
      return null;
    }
  },
);
