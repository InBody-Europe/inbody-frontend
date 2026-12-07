/** ACF Taxonomy field in "Object" return format (WPGraphQL edges/node). */
export type AcfTaxonomyEdgesField = {
  edges?: Array<{
    node?: {
      id?: string | null;
      slug?: string | null;
      name?: string | null;
    } | null;
  } | null> | null;
} | null;

/**
 * Map an ACF Taxonomy (Object) field to a plain list of term slugs.
 * Returns [] when the field is null or has no edges.
 */
export function mapTermSlugs(
  taxonomyField: AcfTaxonomyEdgesField | undefined,
): string[] {
  const edges = taxonomyField?.edges;
  if (!edges?.length) return [];

  const slugs: string[] = [];
  for (const edge of edges) {
    const slug = edge?.node?.slug?.trim();
    if (slug) slugs.push(slug);
  }
  return slugs;
}
