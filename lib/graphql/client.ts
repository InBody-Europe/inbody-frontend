import { GraphQLClient } from "graphql-request";

const wordpressApiUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

if (!wordpressApiUrl) {
  throw new Error(
    "Missing NEXT_PUBLIC_WORDPRESS_API_URL. Set it in .env.local to your WPGraphQL endpoint (e.g. https://example.com/graphql)."
  );
}

export const graphqlClient = new GraphQLClient(wordpressApiUrl);

export function fetchGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  return graphqlClient.request<T>(query, variables);
}
